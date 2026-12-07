import { Avatar } from '@astryxdesign/core/Avatar'
import { Badge } from '@astryxdesign/core/Badge'
import { Banner } from '@astryxdesign/core/Banner'
import { Button } from '@astryxdesign/core/Button'
import { Card } from '@astryxdesign/core/Card'
import { Switch } from '@astryxdesign/core/Switch'
import { Text } from '@astryxdesign/core/Text'
import { TextInput } from '@astryxdesign/core/TextInput'
import type { CanvasElement } from '../../../shared/schema'

type AstryxElementRendererProps = {
  element: CanvasElement
  interactive?: boolean
  onClick?: () => void
}

export const SUPPORTED_ASTRYX_COMPONENTS = [
  'Button',
  'Badge',
  'Banner',
  'Card',
  'TextInput',
  'Switch',
  'Avatar',
  'Text'
] as const

export function AstryxElementRenderer({ element, interactive = false, onClick }: AstryxElementRendererProps) {
  const comp = element.astryxComponent
  const wrapperStyle = interactive ? undefined : ({ pointerEvents: 'none', width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' } as const)

  if (comp === 'Button') {
    const variant = element.astryxVariant === 'secondary' ? 'secondary' : 'primary'
    return (
      <div style={wrapperStyle}>
        <Button
          label={element.text || element.name}
          variant={variant}
          size="md"
          onClick={interactive ? onClick : undefined}
        />
      </div>
    )
  }

  if (comp === 'Badge') {
    return (
      <div style={wrapperStyle}>
        <Badge label={element.text || element.name} variant="neutral" />
      </div>
    )
  }

  if (comp === 'Banner') {
    return (
      <div style={wrapperStyle}>
        <Banner status="info" title={element.text || element.name} />
      </div>
    )
  }

  if (comp === 'Card' || comp === 'ClickableCard') {
    return (
      <div style={wrapperStyle}>
        <Card width="100%" height="100%">
          {element.text ? <Text>{element.text}</Text> : null}
        </Card>
      </div>
    )
  }

  if (comp === 'TextInput' || comp === 'SearchInput') {
    return (
      <div style={wrapperStyle}>
        <TextInput
          label={element.name}
          isLabelHidden
          value=""
          placeholder={element.text || element.name}
          onChange={() => undefined}
        />
      </div>
    )
  }

  if (comp === 'Switch') {
    return (
      <div style={wrapperStyle}>
        <Switch label={element.text || element.name} value onChange={() => undefined} />
      </div>
    )
  }

  if (comp === 'Avatar') {
    return (
      <div style={wrapperStyle}>
        <Avatar name={element.text || element.name} />
      </div>
    )
  }

  if (comp === 'Text') {
    return (
      <div style={wrapperStyle}>
        <Text>{element.text || element.name}</Text>
      </div>
    )
  }

  return null
}
