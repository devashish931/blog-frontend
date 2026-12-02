import LoginForm from "@/components/loginForm";

interface Props {
  searchParams: Promise<{ redirect?: string }>;
}

export default async function LoginPage({ searchParams }: Props) {
  const { redirect } = await searchParams;

  return <LoginForm redirectTo={redirect} />;
}
