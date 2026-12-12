import { PipTrigger, PipWrapper } from '@pip-it-up/react'
import { useCallback, useRef } from 'react'
import { Editor, TLComponents, Tldraw } from 'tldraw'
import 'tldraw/tldraw.css'

function PipIcon() {
	return (
		<svg
			width="18"
			height="18"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="2"
			strokeLinecap="round"
			strokeLinejoin="round"
			aria-hidden="true"
		>
			<path d="M21 9V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v10c0 1.1.9 2 2 2h4" />
			<rect width="10" height="7" x="12" y="13" rx="2" />
		</svg>
	)
}

const components: TLComponents = {
	SharePanel: () => (
		<div style={{ pointerEvents: 'all', padding: 8 }}>
			<PipTrigger
				className="tlui-button tlui-button__icon"
				aria-label="Open in Picture-in-Picture"
				style={{
					width: 36,
					height: 36,
					borderRadius: 'var(--tl-radius-4)',
					background: 'var(--tl-color-panel)',
					boxShadow: 'var(--tl-shadow-2)',
					color: 'var(--tl-color-text)',
				}}
			>
				<PipIcon />
			</PipTrigger>
		</div>
	),
}

export default function BasicExample() {
	const editorRef = useRef<Editor | null>(null)

	// tldraw's useCanvasEvents caches ownerDocument across renders; nudge it on dock-back.
	const onClose = useCallback(() => {
		requestAnimationFrame(() => {
			const editor = editorRef.current
			if (!editor) return
			const tool = editor.getCurrentToolId()
			editor.setCurrentTool(tool === 'select' ? 'hand' : 'select')
			editor.setCurrentTool(tool)
		})
	}, [])

	return (
		<div className="tldraw__editor">
			<PipWrapper
				id="tldraw-basic"
				layout="fluid"
				width={960}
				height={640}
				onClose={onClose}
				originStyle={{ width: '100%', height: '100%' }}
				style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden' }}
			>
				<Tldraw
					components={components}
					onMount={(editor) => {
						editorRef.current = editor
					}}
				/>
			</PipWrapper>
		</div>
	)
}
