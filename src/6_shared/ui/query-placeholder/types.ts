export type QueryPlaceholderProps = {
  type: 'empty' | 'error' | 'invalidPath' | 'errorBoundary';
  customMessage?: string;
  onClick?: () => void;
};
