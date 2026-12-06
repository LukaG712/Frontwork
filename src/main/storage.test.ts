// @vitest-environment node
import { mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { createDefaultDocument, defaultSettings } from '../shared/schema'
import { FileStorageService, isValidAssetFilename, isValidProjectId } from './storage'

let tempRoot = ''
let storage: FileStorageService

beforeEach(async () => {
  tempRoot = await mkdtemp(join(tmpdir(), 'frontwork-storage-test-'))
  storage = new FileStorageService(tempRoot)
})

afterEach(async () => {
  if (tempRoot) await rm(tempRoot, { recursive: true, force: true })
})

describe('FileStorageService', () => {
  it('validates project ids and asset filenames against path traversal', () => {
    expect(isValidProjectId('project-123_abc')).toBe(true)
    expect(isValidProjectId('../escape')).toBe(false)
    expect(isValidProjectId('a/b')).toBe(false)

    expect(isValidAssetFilename('hero-banner.png')).toBe(true)
    expect(isValidAssetFilename('../secret.txt')).toBe(false)
    expect(isValidAssetFilename('dir/file.png')).toBe(false)
  })

  it('saves and loads workspace, libraries, and multi-page documents atomically', async () => {
    expect(await storage.hasWorkspaceFile()).toBe(false)

    await storage.saveWorkspace({
      version: 2,
      projects: [{ id: 'project-1', name: 'Marketing Site', createdAt: 100, updatedAt: 200 }],
      settings: { ...defaultSettings, workspaceName: 'Studio A', theme: 'dark' }
    })

    expect(await storage.hasWorkspaceFile()).toBe(true)
    const loadedWorkspace = await storage.loadWorkspace()
    expect(loadedWorkspace.projects).toHaveLength(1)
    expect(loadedWorkspace.settings.workspaceName).toBe('Studio A')
    expect(loadedWorkspace.settings.theme).toBe('dark')

    const doc = createDefaultDocument('Marketing Site')
    doc.pages[0].elements.push({
      id: 'el-1',
      frameId: doc.pages[0].frames[0].id,
      type: 'text',
      name: 'Headline',
      x: 40,
      y: 60,
      width: 300,
      height: 48,
      text: 'Welcome',
      color: '#111111',
      background: 'transparent',
      opacity: 0.9,
      visible: true,
      locked: false
    })

    await storage.saveDocument('project-1', doc)
    const loadedDoc = await storage.loadDocument('project-1')
    expect(loadedDoc.title).toBe('Marketing Site')
    expect(loadedDoc.pages[0].elements).toHaveLength(1)
    expect(loadedDoc.pages[0].elements[0]).toMatchObject({ text: 'Welcome', opacity: 0.9 })
  })

  it('stores, reads, and clears crash recovery snapshots', async () => {
    const doc = createDefaultDocument('Unsaved Work')
    await storage.saveRecoverySnapshot('project-2', doc)

    const snapshot = await storage.loadRecoverySnapshot('project-2')
    expect(snapshot).not.toBeNull()
    expect(snapshot?.document.title).toBe('Unsaved Work')

    await storage.clearRecoverySnapshot('project-2')
    expect(await storage.loadRecoverySnapshot('project-2')).toBeNull()
  })

  it('imports image assets safely and resolves only scoped asset paths', async () => {
    const sampleImage = join(tempRoot, 'sample logo.png')
    await writeFile(sampleImage, Buffer.from([137, 80, 78, 71]))

    const imported = await storage.importImageAsset('project-3', sampleImage)
    expect(imported.url).toMatch(/^frontwork-asset:\/\/project-3\/sample-logo-\d+\.png$/)

    const resolved = storage.resolveAssetPath('project-3', imported.filename)
    expect(resolved).not.toBeNull()
    expect(resolved?.endsWith(imported.filename)).toBe(true)

    expect(storage.resolveAssetPath('../outside', imported.filename)).toBeNull()
    expect(storage.resolveAssetPath('project-3', '../document.json')).toBeNull()
  })

  it('deletes project data cleanly', async () => {
    const doc = createDefaultDocument('Temp')
    await storage.saveDocument('project-del', doc)
    await storage.saveRecoverySnapshot('project-del', doc)
    await storage.deleteProjectData('project-del')

    expect(await storage.loadRecoverySnapshot('project-del')).toBeNull()
    const fallback = await storage.loadDocument('project-del', 'Fresh')
    expect(fallback.title).toBe('Fresh')
  })
})
