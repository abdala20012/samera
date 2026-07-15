import { motion } from 'framer-motion'
import './MeaningSection.css'

const letters = [
  { l: 'س', text: 'سندي في الدنيا وسبب سعادتي كل يوم' },
  { l: 'م', text: 'مفيش زيها ولا هيبقى فيه' },
  { l: 'ي', text: 'يا أحلى حاجة حصلتلي في حياتي' },
  { l: 'ر', text: 'روح قلبي وراحة بالي وقت التعب' },
  { l: 'ة', text: 'آخر حرف في اسمها، وأول حاجة بفكر فيها' },
]

export default function MeaningSection() {
  return (
    <section className="meaning-section">
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <span className="section-tag">بحبك</span>
        <h2 className="section-title">مش مجرد كلمة بقولهالك</h2>
        <p className="section-subtitle">
          دي إحساس خارج من جوة قلبي، وكل حرف في الكلمة دي ليه معنى ♥
        </p>
      </motion.div>

      <div className="meaning-grid">
        {letters.map((item, i) => (
          <motion.div
            key={i}
            className="meaning-card"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: i * 0.12 }}
          >
            <span className="meaning-letter">{item.l}</span>
            <span className="meaning-text">{item.text}</span>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
