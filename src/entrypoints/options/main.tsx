import { render } from 'preact';
import '../../features/shared/ui.css';
import './style.css';
import { OptionsApp } from './App';

const root = document.getElementById('root');
if (root) {
  render(<OptionsApp />, root);
}
