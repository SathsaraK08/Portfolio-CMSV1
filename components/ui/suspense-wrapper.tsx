import { Suspense } from "react"
import { LoadingSpinner } from "./loading-spinner"

interface SuspenseWrapperProps {
  children: React.ReactNode
  fallback?: React.ReactNode
}

export function SuspenseWrapper({ children, fallback }: SuspenseWrapperProps) {
  return (
    <Suspense fallback={fallback || <LoadingSpinner size="lg" className="py-20" />}>
      {children}
    </Suspense>
  )
}
