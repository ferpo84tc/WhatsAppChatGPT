interface DateSeparatorProps {
  label: string
}

export function DateSeparator({ label }: DateSeparatorProps) {
  return (
    <div className="flex items-center justify-center my-3">
      <span className="bg-white/80 backdrop-blur-sm text-wa-text-secondary text-xs px-3 py-1 rounded-full shadow-sm select-none">
        {label}
      </span>
    </div>
  )
}
