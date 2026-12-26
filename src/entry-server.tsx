import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import { renderHead } from './seo';
import type { PageData } from './types';

export const render = (data: PageData) => ({
  html: renderToString(<StrictMode><App data={data} /></StrictMode>),
  head: renderHead(data),
});
