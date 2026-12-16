import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import type { FaqItem } from '../../types';

interface FaqAccordionProps {
  items: FaqItem[];
}

const ACCORDION_EASE = [0.23, 1, 0.32, 1] as const;

export function FaqAccordion({ items }: FaqAccordionProps) {
  const { lang } = useLanguage();
  const shouldReduceMotion = useReducedMotion();
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="divide-y divide-[#0B1A30]/10 border-y border-[#0B1A30]/10">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id}>
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : item.id)}
              aria-expanded={isOpen}
              className="pressable flex w-full items-center justify-between gap-4 py-5 text-start cursor-pointer"
            >
              <span className="text-sm font-medium text-[#1B3660] sm:text-base">
                {item.question[lang]}
              </span>
              <span className="shrink-0 text-[#64748B]">
                {isOpen ? (
                  <Minus className="h-4 w-4 text-[#0B1A30]" strokeWidth={1.5} />
                ) : (
                  <Plus className="h-4 w-4" strokeWidth={1.5} />
                )}
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  key="content"
                  initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                  animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, height: 'auto' }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                  transition={{ duration: 0.22, ease: ACCORDION_EASE }}
                  className="overflow-hidden"
                >
                  <div className="pb-5 pe-8 text-sm leading-relaxed text-[#64748B]">
                    {item.answer[lang]}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
