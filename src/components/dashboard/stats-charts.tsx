"use client";

import {
  Area,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Legend,
  Line,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card } from "@/components/ui/card";

export type ProgressPoint = {
  day: string;
  economies: number;
  jours: number;
};

export type DailyCravingPoint = {
  day: string;
  envies: number;
};

export type DistributionPoint = {
  name: string;
  value: number;
};

type StatsChartsProps = {
  dailyCravings: DailyCravingPoint[];
  emotionDistribution: DistributionPoint[];
  progress: ProgressPoint[];
  resultDistribution: DistributionPoint[];
};

const chartColors = ["#2D6C7C", "#EC7D5B", "#7FB3D5", "#D96C7A", "#173F4A"];

export function StatsCharts({
  dailyCravings,
  emotionDistribution,
  progress,
  resultDistribution,
}: StatsChartsProps) {
  return (
    <div className="grid gap-5 xl:grid-cols-2">
      <ChartCard
        description="Une lecture simple de ta progression depuis le debut du parcours actif."
        hasData={progress.length > 0}
        title="Courbe de progression"
      >
        <ResponsiveContainer height={320} width="100%">
          <ComposedChart data={progress} margin={{ bottom: 0, left: -18, right: 8, top: 8 }}>
            <CartesianGrid stroke="#DDE6EA" strokeDasharray="4 4" />
            <XAxis dataKey="day" tickLine={false} />
            <YAxis allowDecimals={false} tickLine={false} />
            <Tooltip />
            <Area
              dataKey="jours"
              fill="#BEE7DF"
              name="Jours sans consommation"
              stroke="#2D6C7C"
              strokeWidth={2}
              type="monotone"
            />
            <Line
              dataKey="economies"
              dot={false}
              name="Argent economise"
              stroke="#EC7D5B"
              strokeWidth={2}
              type="monotone"
            />
          </ComposedChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard
        description="Le volume d'envies declarees sur les deux dernieres semaines."
        hasData={dailyCravings.some((point) => point.envies > 0)}
        title="Envies par jour"
      >
        <ResponsiveContainer height={320} width="100%">
          <BarChart data={dailyCravings} margin={{ bottom: 0, left: -18, right: 8, top: 8 }}>
            <CartesianGrid stroke="#DDE6EA" strokeDasharray="4 4" />
            <XAxis dataKey="day" tickLine={false} />
            <YAxis allowDecimals={false} tickLine={false} />
            <Tooltip />
            <Bar dataKey="envies" fill="#2D6C7C" name="Envies" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard
        description="Les emotions qui reviennent le plus souvent dans tes envies."
        hasData={emotionDistribution.length > 0}
        title="Emotions frequentes"
      >
        <ResponsiveContainer height={320} width="100%">
          <PieChart>
            <Pie
              cx="50%"
              cy="50%"
              data={emotionDistribution}
              dataKey="value"
              innerRadius={58}
              nameKey="name"
              outerRadius={104}
              paddingAngle={3}
            >
              {emotionDistribution.map((entry, index) => (
                <Cell
                  fill={chartColors[index % chartColors.length]}
                  key={entry.name}
                />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard
        description="La repartition entre resistance, consommation et aide demandee."
        hasData={resultDistribution.some((point) => point.value > 0)}
        title="Resultats des envies"
      >
        <ResponsiveContainer height={320} width="100%">
          <BarChart
            data={resultDistribution}
            layout="vertical"
            margin={{ bottom: 0, left: 24, right: 8, top: 8 }}
          >
            <CartesianGrid stroke="#DDE6EA" strokeDasharray="4 4" />
            <XAxis allowDecimals={false} type="number" />
            <YAxis dataKey="name" tickLine={false} type="category" width={92} />
            <Tooltip />
            <Bar dataKey="value" name="Total" radius={[0, 6, 6, 0]}>
              {resultDistribution.map((entry, index) => (
                <Cell
                  fill={chartColors[index % chartColors.length]}
                  key={entry.name}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>
    </div>
  );
}

type ChartCardProps = {
  children: React.ReactNode;
  description: string;
  hasData: boolean;
  title: string;
};

function ChartCard({ children, description, hasData, title }: ChartCardProps) {
  return (
    <Card className="p-5 shadow-soft">
      <div className="mb-5">
        <h2 className="text-xl font-semibold text-ink-950">{title}</h2>
        <p className="mt-1 text-sm leading-6 text-ink-600">{description}</p>
      </div>
      {hasData ? (
        <div className="h-[320px] w-full">{children}</div>
      ) : (
        <div className="flex h-[320px] items-center justify-center rounded-lg border border-dashed border-border bg-mist/60 p-6 text-center text-sm leading-6 text-ink-600">
          Pas encore assez de donnees pour afficher ce graphique.
        </div>
      )}
    </Card>
  );
}
