import JSZip from 'jszip'

// ── Namespace URIs ──────────────────────────────────────────────────────────
const NS_A  = 'http://schemas.openxmlformats.org/drawingml/2006/main'
const NS_P  = 'http://schemas.openxmlformats.org/presentationml/2006/main'
const NS_R  = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships'
const NS_PR = 'http://schemas.openxmlformats.org/package/2006/relationships'

const xmlParser = new DOMParser()
const parseXml  = (str) => xmlParser.parseFromString(str, 'application/xml')

const tags = (el, ns, name) => Array.from(el.getElementsByTagNameNS(ns, name))
const tag  = (el, ns, name) => el.getElementsByTagNameNS(ns, name)[0] ?? null

// ── Colour helpers ──────────────────────────────────────────────────────────
function parseColor(el) {
  if (!el) return null
  const solid = tag(el, NS_A, 'solidFill')
  if (!solid) return null
  const srgb = tag(solid, NS_A, 'srgbClr')
  if (srgb) return '#' + srgb.getAttribute('val')
  return null
}

// ── EMU → percentage of slide dimension ────────────────────────────────────
function pct(emu, total) { return (parseInt(emu) / parseInt(total)) * 100 }

function parseXfrm(spPr, sw, sh) {
  const xfrm = tag(spPr, NS_A, 'xfrm')
  if (!xfrm) return null
  const off = tag(xfrm, NS_A, 'off')
  const ext = tag(xfrm, NS_A, 'ext')
  if (!off || !ext) return null
  const rot = xfrm.getAttribute('rot')
  return {
    x:   pct(off.getAttribute('x')  ?? 0, sw),
    y:   pct(off.getAttribute('y')  ?? 0, sh),
    w:   pct(ext.getAttribute('cx') ?? 0, sw),
    h:   pct(ext.getAttribute('cy') ?? 0, sh),
    rot: rot ? parseInt(rot) / 60000 : 0,
    flipH: xfrm.getAttribute('flipH') === '1',
    flipV: xfrm.getAttribute('flipV') === '1',
  }
}

// ── Text parsing ─────────────────────────────────────────────────────────
function parseParagraphs(txBody) {
  return tags(txBody, NS_A, 'p').map(p => {
    const pPr   = tag(p, NS_A, 'pPr')
    const align = pPr?.getAttribute('algn') ?? 'l'
    const spcBef = pPr ? tag(pPr, NS_A, 'spcBef') : null
    const spcPts = spcBef ? tag(spcBef, NS_A, 'spcPts') : null
    const spaceBefore = spcPts ? parseInt(spcPts.getAttribute('val')) / 100 : 0

    const runs = tags(p, NS_A, 'r').map(r => {
      const rPr  = tag(r, NS_A, 'rPr')
      const tEl  = tag(r, NS_A, 't')
      const sz   = rPr?.getAttribute('sz')
      return {
        text:      tEl?.textContent ?? '',
        bold:      rPr?.getAttribute('b') === '1',
        italic:    rPr?.getAttribute('i') === '1',
        underline: rPr?.getAttribute('u') === 'sng',
        fontSize:  sz ? parseInt(sz) / 100 : null,
        color:     parseColor(rPr),
      }
    })

    return { align, runs, spaceBefore }
  })
}

// ── Resolve media path relative to a slide path ─────────────────────────────
function resolveMedia(slidePath, target) {
  // slidePath: 'ppt/slides/slide1.xml'  target: '../media/image1.png'
  const base = slidePath.split('/').slice(0, -1).join('/')
  const parts = (base + '/' + target).split('/')
  const resolved = []
  for (const p of parts) {
    if (p === '..') resolved.pop()
    else if (p && p !== '.') resolved.push(p)
  }
  return resolved.join('/')
}

// ── Image MIME type ──────────────────────────────────────────────────────────
function mime(ext) {
  const map = { png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg',
                gif: 'image/gif', svg: 'image/svg+xml', webp: 'image/webp' }
  return map[ext?.toLowerCase()] ?? null
}

// ── Parse slide relationships → { rId: base64DataURL } ──────────────────────
async function parseSlideImages(zip, slidePath) {
  const relsPath = slidePath.replace(/\/([^/]+)$/, '/_rels/$1.rels')
  const relsFile = zip.file(relsPath)
  if (!relsFile) return {}

  const relsXml = parseXml(await relsFile.async('string'))
  const map = {}

  for (const rel of tags(relsXml, NS_PR, 'Relationship')) {
    const type   = rel.getAttribute('Type') ?? ''
    const target = rel.getAttribute('Target') ?? ''
    const id     = rel.getAttribute('Id')
    if (!type.includes('image') || !target) continue

    const mediaPath = resolveMedia(slidePath, target)
    const mediaFile = zip.file(mediaPath)
    if (!mediaFile) continue

    const ext = mediaPath.split('.').pop()
    const mimeType = mime(ext)
    if (!mimeType) continue          // skip EMF/WMF

    try {
      const b64 = await mediaFile.async('base64')
      map[id] = `data:${mimeType};base64,${b64}`
    } catch { /* skip unreadable */ }
  }
  return map
}

// ── Parse background ─────────────────────────────────────────────────────────
function parseBackground(slideXml, imageMap) {
  const bg   = tag(slideXml, NS_P, 'bg')
  if (!bg) return '#FFFFFF'
  const bgPr = tag(bg, NS_P, 'bgPr')
  if (!bgPr) return '#FFFFFF'

  // Solid colour
  const col = parseColor(bgPr)
  if (col) return col

  // Background image
  const blipFill = tag(bgPr, NS_A, 'blipFill')
  if (blipFill) {
    const blip = tag(blipFill, NS_A, 'blip')
    const rId  = blip?.getAttributeNS(NS_R, 'embed') ?? blip?.getAttribute('r:embed')
    if (rId && imageMap[rId]) return { type: 'image', src: imageMap[rId] }
  }
  return '#FFFFFF'
}

// ── Parse a single slide XML ─────────────────────────────────────────────────
async function parseSlide(zip, slidePath, sw, sh) {
  const slideFile = zip.file(slidePath)
  if (!slideFile) return null

  const slideXml = parseXml(await slideFile.async('string'))
  const imageMap = await parseSlideImages(zip, slidePath)
  const shapes   = []

  // Text shapes
  for (const sp of tags(slideXml, NS_P, 'sp')) {
    const spPr  = tag(sp, NS_P, 'spPr')
    const txBody = tag(sp, NS_P, 'txBody')
    if (!txBody) continue

    const paragraphs = parseParagraphs(txBody)
    const hasText    = paragraphs.some(p => p.runs.some(r => r.text.trim()))
    if (!hasText) continue

    const bodyPr = tag(txBody, NS_A, 'bodyPr')
    const anchor = bodyPr?.getAttribute('anchor') ?? 't'

    // Default font size from list style
    const lstStyle  = tag(txBody, NS_A, 'lstStyle')
    const defPPr    = lstStyle ? tag(lstStyle, NS_A, 'defPPr') : null
    const defRPr    = defPPr   ? tag(defPPr,   NS_A, 'defRPr') : null
    const defSz     = defRPr?.getAttribute('sz')
    const defaultFontSize = defSz ? parseInt(defSz) / 100 : null

    shapes.push({
      type: 'text',
      xfrm: spPr ? parseXfrm(spPr, sw, sh) : null,
      paragraphs,
      fill: spPr ? parseColor(spPr) : null,
      anchor,
      defaultFontSize,
    })
  }

  // Images / pictures
  for (const pic of tags(slideXml, NS_P, 'pic')) {
    const spPr    = tag(pic, NS_P, 'spPr')
    const blipFill = tag(pic, NS_P, 'blipFill')
    const blip    = blipFill ? tag(blipFill, NS_A, 'blip') : null
    if (!blip) continue

    const rId = blip.getAttributeNS(NS_R, 'embed') ?? blip.getAttribute('r:embed')
    const src = imageMap[rId]
    if (!src) continue

    shapes.push({
      type: 'image',
      xfrm: spPr ? parseXfrm(spPr, sw, sh) : null,
      src,
    })
  }

  // Connector shapes with colour fills (decorative)
  for (const cxnSp of tags(slideXml, NS_P, 'cxnSp')) {
    const spPr = tag(cxnSp, NS_P, 'spPr')
    if (!spPr) continue
    const fill  = parseColor(spPr)
    const xfrm  = parseXfrm(spPr, sw, sh)
    if (fill && xfrm) shapes.push({ type: 'shape', xfrm, fill })
  }

  return {
    shapes,
    background: parseBackground(slideXml, imageMap),
    aspectRatio: parseInt(sw) / parseInt(sh),
  }
}

// ── Main export ──────────────────────────────────────────────────────────────
export async function parsePptx(file) {
  const zip     = await JSZip.loadAsync(file)
  const presStr = await zip.file('ppt/presentation.xml').async('string')
  const presXml = parseXml(presStr)

  // Slide dimensions
  const sldSz = tag(presXml, NS_P, 'sldSz')
  const sw = sldSz?.getAttribute('cx') ?? 9144000
  const sh = sldSz?.getAttribute('cy') ?? 6858000

  // Presentation relationships → slide file paths
  const presRelsStr = await zip.file('ppt/_rels/presentation.xml.rels').async('string')
  const presRels    = parseXml(presRelsStr)
  const relMap      = {}
  for (const rel of tags(presRels, NS_PR, 'Relationship')) {
    relMap[rel.getAttribute('Id')] = rel.getAttribute('Target')
  }

  // Slide order from sldIdLst
  const slideIds = tags(presXml, NS_P, 'sldId')
  const slides   = []

  for (const sldId of slideIds) {
    const rId    = sldId.getAttributeNS(NS_R, 'id') ?? sldId.getAttribute('r:id')
    const target = relMap[rId]
    if (!target) continue
    const slidePath = 'ppt/' + target.replace(/^\//, '')
    const slide = await parseSlide(zip, slidePath, sw, sh)
    if (slide) slides.push(slide)
  }

  return {
    name: file.name.replace(/\.pptx$/i, ''),
    slides,
    aspectRatio: parseInt(sw) / parseInt(sh),
  }
}
