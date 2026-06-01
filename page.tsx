'use client';

import { useState, useEffect } from 'react';
import { ShieldAlert, Users, Key } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { setRoleAction, clearRoleAction } from './actions';

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState<string | null>(null);

  // Clear the role cookie safely via server action
  useEffect(() => {
    clearRoleAction();
  }, []);

  const loginAs = async (role: 'Officer' | 'Member') => {
    setLoading(role);
    // Enforce third-party iframe cookie safety using Server Actions
    await setRoleAction(role);
    router.push('/dashboard');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 font-sans">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center text-orange-600">
          <ShieldAlert className="h-16 w-16" />
        </div>
        <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900 tracking-tight">
          L-SIMS Portal
        </h2>
        <p className="mt-2 text-center text-sm text-gray-600">
          Longhorn EMS First Response Organization
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10 border border-slate-200">
          <p className="text-sm font-medium text-gray-700 mb-6 text-center">
            Select your role to view the prototype
          </p>
          
          <div className="space-y-4">
            <button
              onClick={() => loginAs('Officer')}
              disabled={loading !== null}
              className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-orange-600 hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 disabled:opacity-50 transition-colors"
            >
              <Key className="mr-2 h-5 w-5" />
              {loading === 'Officer' ? 'Authenticating...' : 'Login as Officer'}
            </button>

            <button
              onClick={() => loginAs('Member')}
              disabled={loading !== null}
              className="w-full flex justify-center items-center py-3 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 disabled:opacity-50 transition-colors"
            >
              <Users className="mr-2 h-5 w-5" />
              {loading === 'Member' ? 'Authenticating...' : 'Login as Member'}
            </button>
          </div>
          
          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">
                  HIPAA Compliant System
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
