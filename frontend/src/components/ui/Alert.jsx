import Icon from './Icon';

const ICONS = { error: 'alert', success: 'check', info: 'search' };

export default function Alert({ type = 'error', children }) {
  return (
    <div className={`alert alert--${type}`} role={type === 'error' ? 'alert' : 'status'}>
      <Icon name={ICONS[type]} />
      <p>{children}</p>
    </div>
  );
}
