// Shows `**text**` in bold. The texts are ours: nothing here comes from visitors.
export default function RichText({ children }) {
  return children.split('**').map((part, index) => (index % 2 ? <b key={index}>{part}</b> : part))
}
