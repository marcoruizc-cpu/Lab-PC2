import Alert from './Alert';

interface Props { message: string; onRetry: () => void }

export default function ErrorRetry({ message, onRetry }: Props) {
  return (
    <div className="space-y-2">
      <Alert type="error">{message}</Alert>
      <button className="btn" onClick={onRetry}>Reintentar</button>
    </div>
  );
}
