import { motion } from 'framer-motion';
import { Button } from './components/ui/button';

export default function TowerCapitalInvestments() {
  return (
    <div className="font-sans text-gray-100 relative overflow-hidden">
      <nav className="fixed top-0 left-0 w-full bg-gray-950/80 backdrop-blur-md z-50 flex justify-between items-center px-10 py-4 shadow-lg border-b border-amber-400/10">
        <div className="text-amber-400 font-bold text-xl tracking-wide">Tower Capital Investments</div>
        <ul className="flex gap-6 text-sm font-medium">
          {['About', 'Investment', 'Partnership', 'Loan', 'Apply for Loan Funding', 'Contact Us'].map((item) => (
            <li key={item}>
              <a
                href={`#${item.toLowerCase().replace(/ /g, '-')}`}
                className="relative text-gray-300 hover:text-amber-400 transition duration-300 group"
              >
                {item}
                <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-amber-400 group-hover:w-full transition-all duration-300"></span>
              </a>
            </li>
          ))}
        </ul>
        <Button className="bg-amber-500 text-black font-semibold hover:shadow-amber-400/40 transition">
          Apply Now
        </Button>
      </nav>

      <footer className="relative bg-gray-950 py-10 text-center text-gray-400 text-sm overflow-hidden mt-40">
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-amber-500/10 via-yellow-400/20 to-amber-500/10"
          animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
          style={{ backgroundSize: '200% 200%' }}
        ></motion.div>
        <motion.div
          className="absolute inset-0 opacity-20 bg-gradient-to-t from-amber-400/20 via-transparent to-transparent"
          animate={{ opacity: [0.1, 0.3, 0.1] }}
          transition={{ duration: 5, repeat: Infinity, repeatType: 'mirror' }}
        ></motion.div>
        <p className="relative z-10">
          © 2025 Tower Capital Investments | Wall Street, New York | michelapi2000@gmail.com | +1 803-349-3458
        </p>
        <div className="mt-3 flex justify-center gap-4 relative z-10">
          <Button className="bg-amber-500 text-black font-semibold hover:shadow-amber-400/40 transition">
            Apply Now
          </Button>
          <Button className="bg-black text-amber-400 font-semibold hover:shadow-amber-400/40 transition">
            Get Loan Funding
          </Button>
        </div>
      </footer>

      <style jsx>{`
        nav::after {
          content: '';
          position: absolute;
          left: 0;
          bottom: 0;
          width: 100%;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(255,191,0,0.3), transparent);
          animation: shimmer 4s linear infinite;
        }
        @keyframes shimmer {
          0% { background-position: -100% 0; }
          100% { background-position: 100% 0; }
        }
        footer::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: radial-gradient(circle at center, rgba(255, 191, 0, 0.1), transparent 70%);
          animation: pulseGlow 6s ease-in-out infinite;
        }
        @keyframes pulseGlow {
          0%, 100% { opacity: 0.2; }
          50% { opacity: 0.5; }
        }
      `}</style>
    </div>
  );
}
