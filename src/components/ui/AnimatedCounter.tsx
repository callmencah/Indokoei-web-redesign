import { useAnimatedCounter } from "../../hooks/useAnimatedCounter";

interface AnimatedCounterProps {
  end: number;
  suffix?: string;
  label: string;
  light?: boolean;
}

export default function AnimatedCounter({ end, suffix = "", label, light = false }: AnimatedCounterProps) {
  const { count, ref } = useAnimatedCounter({ end, duration: 2200 });

  return (
    <div ref={ref} className="text-center">
      <div className={`font-accent text-5xl md:text-6xl font-bold mb-2 ${light ? "text-off-white" : "text-dark-green"}`}>
        {count}
        <span className={`text-3xl ${light ? "text-very-light" : "text-medium-green"}`}>{suffix}</span>
      </div>
      <p className={`font-body text-sm font-medium uppercase tracking-widest ${light ? "text-very-light" : "text-medium-green"}`}>
        {label}
      </p>
    </div>
  );
}
