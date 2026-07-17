import { getSession } from '@/lib/auth';
import BookingForm from './BookingForm';

export default async function BookingPageWrapper() {
    const session = await getSession();
    return <BookingForm isAuthenticated={!!session} />;
}
