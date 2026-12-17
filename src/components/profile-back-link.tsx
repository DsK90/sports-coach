import Link from "next/link";

export function ProfileBackLink() {
  return (
    <Link href="/profile" className="inline-flex text-sm text-neutral-500 hover:text-neutral-200">
      Profil
    </Link>
  );
}
