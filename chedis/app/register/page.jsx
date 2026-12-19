import DocPage from '../DocPage';
import RegisterForm from './RegisterForm';

export const metadata = { title: '1기 등록 | 체디스 아카데미' };

export default function Register() {
  return (
    <DocPage title="체디스 아카데미 1기 등록">
      <RegisterForm />
    </DocPage>
  );
}
