interface MobileContainerProps {
    children: React.ReactNode;
}

export default function MobileContainer({ children }: MobileContainerProps): React.JSX.Element {
    return (
        <div className="min-h-screen flex justify-center bg-background-light dark:bg-background-dark">
            <div className="w-full max-w-md bg-white dark:bg-[#1f231e] min-h-screen shadow-2xl relative flex flex-col pb-24">
                {children}
            </div>
        </div>
    );
}
