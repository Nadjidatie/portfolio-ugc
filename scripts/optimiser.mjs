// Dépose tes fichiers dans « a-optimiser », puis lance : npm run optimiser
// Les originaux ne sont jamais modifiés : le script crée des copies légères.
import { execFileSync } from 'node:child_process'
import { existsSync, readdirSync, statSync, mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { extname, basename, join } from 'node:path'
import sharp from 'sharp'

const DOSSIER = 'a-optimiser'
const lance = (cmd, args) => execFileSync(cmd, args, { stdio: ['ignore', 'ignore', 'inherit'] })
const ffmpeg = (...args) => lance('ffmpeg', ['-v', 'error', '-y', ...args])
const poids = (f) => (statSync(f).size / 1e6).toFixed(2) + ' Mo'
const propre = (n) => n.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

const fichiers = readdirSync(DOSSIER).filter((f) => !f.startsWith('.'))
if (!fichiers.length) console.log('Le dossier « a-optimiser » est vide.')
const tmp = mkdtempSync(join(tmpdir(), 'portfolio-'))

for (const f of fichiers) {
  const source = join(DOSSIER, f)
  const ext = extname(f).toLowerCase()
  const nom = propre(basename(f, extname(f)))
  const photo = ['.jpg', '.jpeg', '.png', '.heic', '.webp'].includes(ext)
  const video = ['.mp4', '.mov', '.m4v'].includes(ext)
  if (!photo && !video) { console.log(`Ignoré : ${f}`); continue }
  const sortie = photo ? `public/photos/${nom}.webp` : `public/videos/${nom}.mp4`
  if (existsSync(sortie) && !process.argv.includes('--remplacer')) {
    console.log(`Déjà présent : ${sortie} (pour le remplacer : npm run optimiser -- --remplacer)`)
    continue
  }
  if (photo) {
    let entree = source
    if (ext === '.heic') { entree = join(tmp, `${nom}.jpg`); lance('sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', '95', source, '--out', entree]) }
    await sharp(entree).rotate().resize(900, 1200, { fit: 'cover' }).webp({ quality: 82 }).toFile(sortie)
    await sharp(entree).rotate().resize(1500, 2000, { fit: 'cover', withoutEnlargement: true }).webp({ quality: 82 }).toFile(`public/photos/grand/${nom}.webp`)
  } else {
    ffmpeg('-i', source, '-map', '0:v:0', '-map', '0:a:0?', '-map_metadata', '-1', '-vf', 'scale=720:-2:flags=lanczos,format=yuv420p', '-c:v', 'libx264', '-preset', 'slow', '-crf', '25', '-maxrate', '2800k', '-bufsize', '5600k', '-c:a', 'aac', '-b:a', '112k', '-movflags', '+faststart', sortie)
    const image = join(tmp, `${nom}.png`)
    ffmpeg('-ss', '1', '-i', sortie, '-frames:v', '1', image)
    await sharp(image).webp({ quality: 78 }).toFile(`public/videos/${nom}.webp`)
  }
  console.log(`✓ ${f} (${poids(source)}) → ${sortie} (${poids(sortie)})`)
}
rmSync(tmp, { recursive: true })
