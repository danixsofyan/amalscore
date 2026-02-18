import Link from "next/link";
import Image from "next/image";
import { User } from "@/types";

interface HeaderProps {
    user: User;
    title: string;
    subtitle: string;
}

export default function Header({ user, title, subtitle }: HeaderProps): React.JSX.Element {
    return (
        <header className="p-6 flex items-center justify-between sticky top-0 bg-white/80 dark:bg-[#1f231e]/80 backdrop-blur-md z-30">
            <div className="flex flex-col">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-primary-green/80">
                    {subtitle}
                </h2>
                <h1 className="text-xl font-bold text-[#131613] dark:text-white">
                    {title}
                </h1>
            </div>
            <div className="relative">
                <Link href="/settings" className="block w-12 h-12 rounded-full border-2 border-primary-green/20 p-0.5 relative overflow-hidden transition-transform active:scale-95">
                    <Image
                        alt="User Profile"
                        className="rounded-full object-cover"
                        src={user.avatar}
                        fill
                        sizes="48px"
                    />
                </Link>
            </div>
        </header>
    );
}
