"use client";

import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.2, duration: 0.8, ease: "easeOut" as const },
  }),
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 1.2, ease: "easeOut" as const },
  },
};

function Section({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={fadeIn}
      className={`px-6 md:px-12 lg:px-24 ${className}`}
    >
      {children}
    </motion.section>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* ── Hero ── */}
      <section className="flex flex-col items-center justify-center min-h-screen text-center px-6">
        <motion.p
          initial={{ opacity: 0, letterSpacing: "0.4em" }}
          animate={{ opacity: 1, letterSpacing: "0.2em" }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="font-serif text-accent text-sm tracking-[0.2em] mb-8"
        >
          ALT salon
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
          className="font-mincho text-3xl md:text-5xl font-medium leading-relaxed tracking-wider"
        >
          経営を、ひとつの表現へ。
        </motion.h1>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 1.2, ease: "easeOut" }}
          className="w-12 h-px bg-accent mt-12"
        />

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          transition={{ duration: 1, delay: 1.8 }}
          className="text-xs tracking-widest mt-16 text-accent-light"
        >
          scroll
        </motion.p>
      </section>

      {/* ── Narrative ── */}
      <Section className="max-w-2xl mx-auto py-32 md:py-48">
        <div className="space-y-16 md:space-y-24">
          {[
            "アートを飾ること、ましてや自分で描くこと。かつての私にとって、それはどこか気恥ずかしく、不相応なことに思えていました。",
            "市場の評価や、ステークホルダーの思惑。そんな「経済合理性」の中で生きるうちに、私たちは自分自身の純粋な衝動を、どこかに置き忘れてしまったのかもしれません。",
            "芸大に通う友人と出会い、共に悩み、手を動かす時間の中で気づいたことがあります。自社を語るための表現を自らつくり、あるいは作家の魂を空間に迎える。そうして整えられた「玄関」は、単なるオフィスではなく、私たちの生き様そのものになりました。",
          ].map((text, i) => (
            <motion.p
              key={i}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              variants={fadeUp}
              className="font-mincho text-lg md:text-xl leading-[2.2] md:leading-[2.4] tracking-wide text-foreground/85"
            >
              {text}
            </motion.p>
          ))}
        </div>
      </Section>

      {/* ── Divider ── */}
      <div className="flex justify-center py-8">
        <div className="w-px h-24 bg-border" />
      </div>

      {/* ── About the Collective ── */}
      <Section className="max-w-2xl mx-auto py-32 md:py-48">
        <motion.p
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          custom={0}
          className="font-serif text-sm tracking-[0.15em] text-accent mb-16"
        >
          About
        </motion.p>

        <div className="space-y-12 md:space-y-16">
          {[
            "ALT salonは、ビジネスの第一線を走り抜け、その先にある「豊かな問い」を求める人々のための実験場です。",
            "ここは、アートを「買う」場所ではありません。作品の売買や資産価値ではなく、自分自身の感性と向き合い、経営や暮らしに表現を取り入れるための場です。",
            "作家のアトリエを訪ね、制作の現場に立ち会う。自らの手で何かをつくってみる。あるいは、ひとつの作品を前に、経営者同士が素直な言葉で語り合う。そうした体験を通じて、互いの「作家性」を見つけ、磨いていきます。",
            "一般的なコレクターズクラブとの違いは、鑑賞や所有に留まらないこと。ALT salonでは、参加者自身が表現の当事者になります。",
            "数年来の信頼に基づいた、30名から50名ほどの静かな集まり。",
          ].map((text, i) => (
            <motion.p
              key={i}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              variants={fadeUp}
              className="font-mincho text-base md:text-lg leading-[2] md:leading-[2.2] tracking-wide text-foreground/80"
            >
              {text}
            </motion.p>
          ))}
        </div>
      </Section>

      {/* ── Divider ── */}
      <div className="flex justify-center py-8">
        <div className="w-px h-24 bg-border" />
      </div>

      {/* ── Host Profile ── */}
      <Section className="max-w-2xl mx-auto py-32 md:py-48">
        <motion.p
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          custom={0}
          className="font-serif text-sm tracking-[0.15em] text-accent mb-16"
        >
          Host
        </motion.p>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          custom={1}
        >
          <h3 className="font-serif text-2xl md:text-3xl tracking-wide mb-6">
            Akihiko Shimoyama
          </h3>
          <p className="font-mincho text-sm md:text-base leading-[2] tracking-wide text-foreground/70 mb-4">
            下山明彦
          </p>
          <p className="font-mincho text-base md:text-lg leading-[2.2] tracking-wide text-foreground/80">
            株式会社Senjin Holdings 代表取締役。アートコレクティブALT
            主宰。東京大学卒、東京藝術大学大学院修了。Forbes 30 UNDER 30
            JAPAN 2025 選出。
          </p>
        </motion.div>
      </Section>

      {/* ── Divider ── */}
      <div className="flex justify-center py-8">
        <div className="w-px h-24 bg-border" />
      </div>

      {/* ── Admission ── */}
      <Section className="max-w-2xl mx-auto py-32 md:py-48 text-center">
        <motion.p
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          custom={0}
          className="font-mincho text-lg md:text-xl leading-[2.2] tracking-wide text-foreground/80 mb-16"
        >
          ご紹介制のコミュニティです。
          <br />
          ご興味をお持ちの方は、お気軽にご連絡ください。
        </motion.p>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          custom={1}
        >
          <a
            href="mailto:akihiko.shimoyama@senjinholdings.com?subject=ALT%20salon%20-%20Knock%20the%20door"
            className="inline-block border border-accent/40 text-accent hover:bg-accent hover:text-background px-10 py-4 text-sm tracking-[0.2em] transition-all duration-500 ease-out font-serif"
          >
            Knock the door
          </a>
        </motion.div>
      </Section>

      {/* ── Footer ── */}
      <footer className="py-16 text-center">
        <p className="font-serif text-xs tracking-[0.15em] text-accent-light/60">
          © ALT salon
        </p>
      </footer>
    </main>
  );
}
