import { pageMetadata } from './seo';
import { homeCopy } from './phase-one';
import { HomePage } from './site-pages';
export const metadata = pageMetadata('/', homeCopy.en.meta, homeCopy.en.description);
export default function Page() { return <HomePage language="en" />; }
