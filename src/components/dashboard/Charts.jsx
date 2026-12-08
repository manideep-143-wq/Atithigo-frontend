import { Bar, BarChart, CartesianGrid, Cell, Legend, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

const COLORS = ['#F2542D', '#26211F', '#E8A33D', '#3C8D6E', '#6B625E', '#8FB8DE']
const Box = ({ title, children }) => (
  <section className="card p-5"><h2 className="mb-3 font-bold">{title}</h2><div className="h-64 w-full">{children}</div></section>
)
const money = (v) => `₹${Number(v).toLocaleString('en-IN')}`

export function BarCard({ title, data, xKey, yKey, currency }) {
  return (
    <Box title={title}><ResponsiveContainer><BarChart data={data}><CartesianGrid strokeDasharray="3 3" vertical={false} /><XAxis dataKey={xKey} fontSize={12} /><YAxis fontSize={12} width={55} tickFormatter={currency ? (v) => `₹${v / 1000}k` : undefined} /><Tooltip formatter={currency ? money : undefined} /><Bar dataKey={yKey} fill="#F2542D" radius={[6, 6, 0, 0]} /></BarChart></ResponsiveContainer></Box>
  )
}
export function LineCard({ title, data, xKey, lines, currency }) {
  return (
    <Box title={title}><ResponsiveContainer><LineChart data={data}><CartesianGrid strokeDasharray="3 3" vertical={false} /><XAxis dataKey={xKey} fontSize={12} /><YAxis fontSize={12} width={55} tickFormatter={currency ? (v) => `₹${v / 1000}k` : undefined} /><Tooltip formatter={currency ? money : undefined} /><Legend />{lines.map(([key, name], i) => <Line key={key} type="monotone" dataKey={key} name={name} stroke={COLORS[i]} strokeWidth={2} dot={false} />)}</LineChart></ResponsiveContainer></Box>
  )
}
export function PieCard({ title, data }) {
  return (
    <Box title={title}><ResponsiveContainer><PieChart><Pie data={data} dataKey="value" nameKey="name" outerRadius={85} label>{data.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}</Pie><Tooltip /><Legend /></PieChart></ResponsiveContainer></Box>
  )
}
