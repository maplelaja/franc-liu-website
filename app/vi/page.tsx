import { pageMetadata } from '../seo';
import { homeCopy } from '../phase-one';
import { HomePage } from '../site-pages';
export const metadata = pageMetadata('/vi', homeCopy.vi.meta, homeCopy.vi.description);
export default function Page() { return <HomePage language="vi" />; }
