import styles from './Button.module.css'

export const Button = ({ children, onClick }: { 
  children: React.ReactNode; 
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void 
}) => {
  return <button className={styles.Button} onClick={onClick}>{children}</button>;
};

