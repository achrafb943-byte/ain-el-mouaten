import { Link } from 'react-router-dom';
import { useCivic } from '@/components/CivicProvider';
import { Empty } from '@/components/CivicUI';
import { Button } from '@/components/ui/button';
export default function NotFound(){const {t}=useCivic();return <Empty title={t('404 · الصفحة غير موجودة','404 · Page not found')} description={t('ربما تغير الرابط. عد إلى الخريطة للاستكشاف.','This link may have changed. Return to the map to explore.')} action={<Button asChild className="rounded-xl"><Link to="/">{t('العودة إلى الخريطة','Back to map')}</Link></Button>}/>;}
