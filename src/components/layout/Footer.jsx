import { Link } from 'react-router-dom'
import { Stethoscope, Shield, Lock, Globe } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-[#1E2D45] bg-[#04080F]">
      {/* Emergency banner */}
      <div className="bg-[#FF5C5C]/10 border-b border-[#FF5C5C]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 text-center">
          <p className="text-xs text-[#FF5C5C] font-medium">
            ⚠️ DiasporaDoc is not a substitute for emergency care.{' '}
            <strong>Call 999 in a medical emergency.</strong>{' '}
            Samaritans: 116 123 (free, 24/7)
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#00C896] to-[#5B7FFF] flex items-center justify-center">
                <Stethoscope size={16} className="text-[#04080F]" />
              </div>
              <span className="text-lg font-bold" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                Diaspora<span className="gradient-text">Doc</span>
              </span>
            </Link>
            <p className="text-xs text-[#6B7A99] leading-relaxed mb-4">
              Premium telemedicine for the African diaspora in the UK. Connecting you with verified Nigerian and African doctors.
            </p>
            <p className="text-xs text-[#6B7A99]">ICO Registration: ZB123456</p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-sm font-semibold text-[#F0F4FF] mb-4">Platform</h4>
            <ul className="flex flex-col gap-2.5">
              {['Find a Doctor', 'How it Works', 'Pricing', 'For Doctors', 'About Us'].map(l => (
                <li key={l}>
                  <Link to="#" className="text-sm text-[#6B7A99] hover:text-[#00C896] transition-colors">{l}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-[#F0F4FF] mb-4">Legal</h4>
            <ul className="flex flex-col gap-2.5">
              {['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Data Retention', 'GDPR Rights'].map(l => (
                <li key={l}>
                  <Link to="#" className="text-sm text-[#6B7A99] hover:text-[#00C896] transition-colors">{l}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-[#F0F4FF] mb-4">Support</h4>
            <ul className="flex flex-col gap-2.5">
              {['Help Centre', 'Contact Us', 'Report an Issue', 'Safeguarding', 'Accessibility'].map(l => (
                <li key={l}>
                  <Link to="#" className="text-sm text-[#6B7A99] hover:text-[#00C896] transition-colors">{l}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Trust badges */}
        <div className="border-t border-[#1E2D45] mt-10 pt-8">
          <div className="flex flex-wrap gap-4 items-center justify-between">
            <div className="flex flex-wrap gap-4">
              {[
                { icon: <Shield size={14} />, label: 'GMC Verified Doctors' },
                { icon: <Lock size={14} />, label: 'End-to-End Encrypted' },
                { icon: <Globe size={14} />, label: 'ICO Registered' },
                { icon: <Shield size={14} />, label: 'GDPR Compliant' },
              ].map(b => (
                <div key={b.label} className="flex items-center gap-1.5 text-xs text-[#6B7A99] border border-[#1E2D45] px-3 py-1.5 rounded-full">
                  <span className="text-[#00C896]">{b.icon}</span>
                  {b.label}
                </div>
              ))}
            </div>
            <p className="text-xs text-[#6B7A99]">
              © 2025 DiasporaDoc Ltd. All rights reserved.
            </p>
          </div>

          <div className="mt-6 p-4 bg-[#0D1421] rounded-xl border border-[#1E2D45]">
            <p className="text-xs text-[#6B7A99] leading-relaxed">
              <strong className="text-[#F0F4FF]">Important:</strong>{' '}
              Nigeria-based doctors on DiasporaDoc provide <strong>advisory consultations only</strong> and cannot prescribe medication for UK patients.
              UK-based doctors are GMC registered and operate under UK medical law.
              Patient data is retained for 8 years in line with NHS standards.
              DiasporaDoc is registered with the ICO (ZB123456) and complies with UK GDPR.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
