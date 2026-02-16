'use client';
// app/components/PerformanceMonitor.js

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

export default function PerformanceMonitor() {
  const pathname = usePathname();
  const [loadTime, setLoadTime] = useState(null);

  useEffect(() => {
    // পেজ লোড টাইম ট্র্যাক করা
    const navigationEntries = performance.getEntriesByType('navigation');
    if (navigationEntries.length > 0) {
      const loadTime = navigationEntries[0].loadEventEnd - navigationEntries[0].startTime;
      setLoadTime(loadTime);
    }
  }, [pathname]);

  return (
    <div className="fixed bottom-4 right-4 bg-gray-800 text-white p-2 rounded">
      {loadTime ? `পেজ লোড হয়েছে: ${loadTime.toFixed(0)}ms` : 'লোড হচ্ছে...'}
    </div>
  );
}