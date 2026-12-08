import { render } from 'preact';
import '../../features/shared/ui.css';
import './style.css';
import { PopupApp } from './App';

const root = document.getElementById('root');
if (root) {
  render(<PopupApp />, root);
}
