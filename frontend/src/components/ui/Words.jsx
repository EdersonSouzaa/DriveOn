// Texto que sobe palavra por palavra. Use dentro de um elemento com data-reveal="words".
export default function Words({ children }) {
  const words = children.split(' ');
  return words.map((word, index) => (
    <span key={index}>
      <span className="word">
        <span style={{ '--i': index }}>{word}</span>
      </span>
      {index < words.length - 1 && ' '}
    </span>
  ));
}
