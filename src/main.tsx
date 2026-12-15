import { createRoot } from 'react-dom/client';
import './theme/tokens.css';
import './theme/site.css';
import { App } from './App';
import { malayUrvashi } from './data/malay-urvashi';
import { validate } from './data/validate';

const problems = validate(malayUrvashi);
if (problems.length) console.warn('Invitation data needs attention:\n' + problems.join('\n'));

createRoot(document.getElementById('root')!).render(<App inv={malayUrvashi} />);
