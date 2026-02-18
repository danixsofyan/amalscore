interface ProgressBarProps {
    progress: number;
}

export default function ProgressBar({
    progress,
}: ProgressBarProps): React.JSX.Element {
    return (
        <div className="w-full bg-primary-green/10 h-1.5 overflow-hidden rounded-full">
            <div
                className="bg-primary-green h-full rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
            />
        </div>
    );
}
