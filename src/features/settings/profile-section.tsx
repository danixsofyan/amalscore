import type { User } from "@/types";

interface ProfileSectionProps {
    user: User;
}

export default function ProfileSection({
    user,
}: ProfileSectionProps): React.JSX.Element {
    return (
        <section className="flex flex-col items-center text-center space-y-4 pt-2">
            <div className="relative group">
                <div className="size-28 rounded-full border-4 border-primary-green/ 20 p-1">
                    <div
                        className="size-full rounded-full bg-slate-200 bg-cover bg-center overflow-hidden"
                        style={{
                            backgroundImage: user.avatar.startsWith("http")
                                ? `url(${user.avatar})`
                                : undefined,
                        }}
                    >
                        {!user.avatar.startsWith("http") && (
                            <img
                                src={user.avatar}
                                alt={user.name}
                                className="w-full h-full object-cover"
                            />
                        )}
                    </div>
                </div>
                <button className="absolute bottom-0 right-0 bg-primary-green text-white p-2 rounded-full shadow-lg hover:scale-105 transition-transform">
                    <span className="material-symbols-outlined text-sm">edit</span>
                </button>
            </div>
            <div>
                <h2 className="text-2xl font-bold">{user.name}</h2>
                <p className="text-slate-500 dark:text-slate-400 text-sm">
                    danixsofyan@gmail.com
                </p>
            </div>
        </section>
    );
}
