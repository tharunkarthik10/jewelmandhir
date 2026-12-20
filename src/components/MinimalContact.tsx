import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { type FormEvent, useState } from 'react'

interface MinimalContactProps {
  notes: string
  onNotesChange: (value: string) => void
  submitted: boolean
  onSubmittedChange: (value: boolean) => void
}

export function MinimalContact({
  notes,
  onNotesChange,
  submitted,
  onSubmittedChange,
}: MinimalContactProps) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [occasion, setOccasion] = useState('Private Salon Viewing')

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!name.trim() || !phone.trim()) return
    onSubmittedChange(true)
  }

  return (
    <section
      id="appointment"
      className="flex min-h-[72vh] w-full scroll-mt-[116px] flex-col justify-center bg-gradient-to-b from-white via-[#F9F9F9] to-white py-14 sm:py-20"
    >
      <div className="grid w-full items-center gap-8 px-2 sm:px-3 lg:grid-cols-12 lg:gap-10 lg:px-4">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="px-2 sm:px-4 lg:col-span-5"
        >
          <p className="text-[10px] font-medium tracking-[0.26em] text-[#555555] uppercase">
            Private Consultation
          </p>
          <h2 className="mt-2.5 text-3xl leading-[1.16] font-light tracking-[-0.02em] text-[#0A0A0A] sm:text-4xl">
            Visit Jewel Mandhir
            <br />
            with Raghav
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed font-normal text-[#222222]">
            Reserve an unhurried in-boutique or live video consultation. We prepare a custom
            tray tailored to your preferences and upcoming milestones.
          </p>

          <div className="mt-8 space-y-2 border-t border-[#E5E5E5] pt-6 text-xs font-normal text-[#0A0A0A]">
            <p>42 Heritage Arcade, Jubilee Hills Road No. 36, Hyderabad</p>
            <p>1800 212 4554 · concierge@jewelmandhir.com</p>
            <p>Open Daily · 10:30 AM – 8:30 PM</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="bg-[#F6F6F6]/70 p-7 sm:p-10 lg:col-span-7"
        >
          {submitted ? (
            <div className="flex flex-col items-start py-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#0A0A0A] bg-white text-[#0A0A0A]">
                <Check className="h-4.5 w-4.5" />
              </span>
              <h3 className="mt-5 text-2xl font-normal text-[#0A0A0A]">
                Appointment requested
              </h3>
              <p className="mt-2.5 max-w-md text-sm leading-relaxed font-normal text-[#222222]">
                Thank you, {name}. Raghav’s concierge desk will reach out shortly on {phone} to
                confirm your {occasion.toLowerCase()}.
              </p>
              <button
                type="button"
                onClick={() => {
                  onSubmittedChange(false)
                  setName('')
                  setPhone('')
                  onNotesChange('')
                }}
                className="mt-6 text-xs font-medium text-[#0A0A0A] underline underline-offset-4 hover:opacity-65"
              >
                Send another request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="min-name"
                    className="block text-[11px] font-medium tracking-[0.06em] text-[#0A0A0A]"
                  >
                    Full name *
                  </label>
                  <input
                    id="min-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Priya Sharma"
                    className="mt-2 w-full border-b border-[#D4D4D4] bg-transparent pb-2.5 text-sm text-[#0A0A0A] placeholder-[#666666] transition-colors focus:border-[#0A0A0A] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="min-phone"
                    className="block text-[11px] font-medium tracking-[0.06em] text-[#0A0A0A]"
                  >
                    Phone / WhatsApp *
                  </label>
                  <input
                    id="min-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="mt-2 w-full border-b border-[#D4D4D4] bg-transparent pb-2.5 text-sm text-[#0A0A0A] placeholder-[#666666] transition-colors focus:border-[#0A0A0A] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="min-occasion"
                  className="block text-[11px] font-medium tracking-[0.06em] text-[#0A0A0A]"
                >
                  Appointment type
                </label>
                <select
                  id="min-occasion"
                  value={occasion}
                  onChange={(e) => setOccasion(e.target.value)}
                  className="mt-2 w-full border-b border-[#D4D4D4] bg-transparent pb-2.5 text-sm text-[#0A0A0A] transition-colors focus:border-[#0A0A0A] focus:outline-none"
                >
                  <option value="Private Salon Viewing">Private Salon Viewing</option>
                  <option value="Engagement & Solitaire Consultation">
                    Engagement &amp; Solitaire Consultation
                  </option>
                  <option value="Bespoke Commission with Raghav">
                    Bespoke Commission with Raghav
                  </option>
                  <option value="Live Video Viewing">Live Video Viewing</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="min-notes"
                  className="block text-[11px] font-medium tracking-[0.06em] text-[#0A0A0A]"
                >
                  Pieces or notes
                </label>
                <textarea
                  id="min-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => onNotesChange(e.target.value)}
                  placeholder="Share ring size, preferred pieces, or ideal date..."
                  className="mt-2 w-full resize-none border-b border-[#D4D4D4] bg-transparent pb-2.5 text-sm text-[#0A0A0A] placeholder-[#666666] transition-colors focus:border-[#0A0A0A] focus:outline-none"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center bg-[#0A0A0A] px-9 py-4 text-xs font-medium tracking-[0.16em] text-white uppercase transition-colors duration-300 hover:bg-[#333333]"
                >
                  Request appointment
                </button>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  )
}
