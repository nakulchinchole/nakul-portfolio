export default function SectionHead({ no, label, title, dark }) {
  return <div data-reveal><p className={'label ' + (dark ? 'text-mint' : 'text-teal')}>{no} · {label}</p><h2 className={'h2 max-w-3xl ' + (dark ? 'text-porcelain' : 'text-graphite')}>{title}</h2></div>
}
