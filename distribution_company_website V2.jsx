import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";

export default function StrategicCommerceGroupWebsite(){

const brands = [
{ name:"Tru" },
{ name:"Tabasco" },
{ name:"Bigelow Teas" },
{ name:"Celestial Seasonings" },
{ name:"Simple Mills" },
{ name:"Mrs Meyer's" },
{ name:"Cetaphil" },
{ name:"Aquaphor" },
{ name:"Jergens" },
{ name:"Johnson's" },
{ name:"Dr Bronner's" },
{ name:"Miracle Gro" },
{ name:"Ortho" },
{ name:"Roundup" },
{ name:"Seachem" },
{ name:"Seachem Prime" },
{ name:"Kanaplex" },
...Array.from({length:133},(_,i)=>({name:`Brand Partner ${i+1}`}))
]

const products = [
{ name:"Medical Diagnostic Device", sku:"SCG-1001", category:"Medical" },
{ name:"Professional Hair Trimmer", sku:"SCG-1002", category:"Personal Care" },
{ name:"Digital Blood Pressure Monitor", sku:"SCG-1003", category:"Healthcare" },
{ name:"Electric Toothbrush", sku:"SCG-1004", category:"Oral Care" },
{ name:"LED Desk Lamp", sku:"SCG-1005", category:"Electronics" },
{ name:"Orthopedic Support Brace", sku:"SCG-1006", category:"Medical" }
]

return (
<div className="min-h-screen bg-gradient-to-b from-blue-50 to-white text-gray-900">

{/* NAVBAR */}
<div className="bg-white border-b border-blue-100">
<div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

<div className="flex items-center gap-3">
<img src="/mnt/data/StrategicCommerceGroupLogo.png" className="h-12" />
</div>

<div className="flex gap-6 text-sm font-semibold text-gray-700">
<a>Home</a>
<a>Brands</a>
<a>Catalog</a>
<a>Distribution</a>
<a>Suppliers</a>
<a>Partners</a>
<a>Wholesale Login</a>
</div>

</div>
</div>

{/* HERO */}
<section className="bg-gradient-to-r from-blue-600 to-orange-500 text-white py-24 px-6">
<div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">

<div>
<h1 className="text-5xl font-bold leading-tight mb-6">
Strategic Commerce Group
</h1>

<p className="text-lg mb-8 opacity-90">
A national wholesale distribution company connecting manufacturers,
authorized distributors, retailers, and ecommerce sellers.
</p>

<div className="flex gap-4">
<Button className="rounded-2xl bg-white text-blue-700">Open Wholesale Account</Button>
<Button className="rounded-2xl bg-orange-400 text-white">Become A Supplier</Button>
</div>
</div>

<Card className="rounded-2xl shadow-xl">
<CardContent className="p-8">
<h3 className="text-2xl font-semibold mb-6">Distribution Overview</h3>
<ul className="space-y-3 text-gray-600">
<li>150+ Brand Partnerships</li>
<li>5,000+ Active SKUs</li>
<li>Nationwide B2B Distribution</li>
<li>Retail & Ecommerce Supply</li>
<li>Procurement & Fulfillment Solutions</li>
</ul>
</CardContent>
</Card>

</div>
</section>

{/* BRAND WALL */}
<section className="py-20 px-6 bg-white">
<div className="max-w-7xl mx-auto">
<h2 className="text-3xl font-bold text-center mb-12">Brand Portfolio</h2>

<div className="grid grid-cols-2 md:grid-cols-6 gap-6">

{brands.map((brand,index)=>(

<motion.div key={index} whileHover={{scale:1.05}}
className="bg-gray-50 border rounded-xl p-6 text-center shadow-sm flex flex-col items-center">

<div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-orange-400 mb-3"></div>

<span className="text-sm font-medium">{brand.name}</span>

</motion.div>

))}

</div>

<p className="text-center text-gray-500 mt-10">
Strategic Commerce Group continues expanding supplier relationships across multiple industries.
</p>

</div>
</section>

{/* DISTRIBUTION NETWORK */}
<section className="py-24 px-6 bg-gradient-to-r from-blue-50 to-orange-50">

<div className="max-w-6xl mx-auto">

<h2 className="text-3xl font-bold text-center mb-12">National Distribution Network</h2>

<div className="grid md:grid-cols-4 gap-8">

<Card className="rounded-2xl"><CardContent className="p-6">
<h3 className="text-xl font-semibold mb-3">Retail Distribution</h3>
<p className="text-gray-600">Supplying specialty retailers and national resellers.</p>
</CardContent></Card>

<Card className="rounded-2xl"><CardContent className="p-6">
<h3 className="text-xl font-semibold mb-3">Ecommerce Channels</h3>
<p className="text-gray-600">Marketplace distribution infrastructure.</p>
</CardContent></Card>

<Card className="rounded-2xl"><CardContent className="p-6">
<h3 className="text-xl font-semibold mb-3">Wholesale Procurement</h3>
<p className="text-gray-600">Authorized distributor procurement channels.</p>
</CardContent></Card>

<Card className="rounded-2xl"><CardContent className="p-6">
<h3 className="text-xl font-semibold mb-3">Fulfillment Infrastructure</h3>
<p className="text-gray-600">Order management and national logistics.</p>
</CardContent></Card>

</div>

</div>

</section>

{/* TERRITORY MAP */}
<section className="py-24 px-6">
<div className="max-w-6xl mx-auto text-center">

<h2 className="text-3xl font-bold mb-10">North American Distribution Coverage</h2>

<Card className="rounded-2xl shadow-lg">
<CardContent className="p-10">

<p className="text-gray-600 mb-6">
Strategic Commerce Group distributes products across the United States
through retail, ecommerce, and wholesale channels.
</p>

<div className="grid md:grid-cols-3 gap-6 text-sm text-gray-600">
<div>West Coast Distribution</div>
<div>Central Distribution</div>
<div>East Coast Distribution</div>
<div>Online Marketplace Supply</div>
<div>B2B Retail Supply</div>
<div>Wholesale Partner Network</div>
</div>

</CardContent>
</Card>

</div>
</section>

{/* PRODUCT CATALOG */}
<section className="py-20 px-6 bg-white">
<div className="max-w-7xl mx-auto">
<h2 className="text-3xl font-bold text-center mb-12">Wholesale Product Catalog</h2>

<div className="grid md:grid-cols-3 gap-8">

{products.map((p,i)=> (
<Card key={i} className="rounded-2xl shadow">
<CardContent className="p-6">
<h3 className="text-xl font-semibold mb-2">{p.name}</h3>
<p className="text-gray-600 text-sm">SKU: {p.sku}</p>
<p className="text-gray-600 text-sm">Category: {p.category}</p>
<Button className="mt-4 rounded-xl">View Details</Button>
</CardContent>
</Card>
))}

</div>

<div className="text-center mt-12">
<p className="text-gray-600 mb-4">Full wholesale catalog access will be available soon for approved retailers.</p>
<Button className="rounded-2xl bg-blue-600 text-white">Request Catalog Access (Coming Soon)</Button>
</div>

</div>
</section>

{/* B2B ORDER SYSTEM */}
<section className="py-24 px-6 bg-gray-50">
<div className="max-w-6xl mx-auto">

<h2 className="text-3xl font-bold text-center mb-12">B2B Order Management System</h2>

<div className="grid md:grid-cols-4 gap-8">

<Card className="rounded-2xl"><CardContent className="p-6"><h3 className="font-semibold">Wholesale Pricing</h3><p className="text-sm text-gray-600">Tiered B2B pricing structure.</p></CardContent></Card>

<Card className="rounded-2xl"><CardContent className="p-6"><h3 className="font-semibold">Case & Pallet Orders</h3><p className="text-sm text-gray-600">Bulk ordering capabilities.</p></CardContent></Card>

<Card className="rounded-2xl"><CardContent className="p-6"><h3 className="font-semibold">Inventory Sync</h3><p className="text-sm text-gray-600">Real-time stock availability.</p></CardContent></Card>

<Card className="rounded-2xl"><CardContent className="p-6"><h3 className="font-semibold">Automated Procurement</h3><p className="text-sm text-gray-600">Supply chain integration.</p></CardContent></Card>

</div>

</div>
</section>

{/* WHOLESALE LOGIN */}
<section className="py-24 bg-gray-100 px-6">
<div className="max-w-4xl mx-auto">

<Card className="rounded-2xl shadow-xl">
<CardContent className="p-10">

<h2 className="text-2xl font-bold text-center mb-6">Wholesale Customer Portal</h2>

<p className="text-center text-gray-600 mb-8">
Approved retailers and distributors can access pricing, inventory,
and order management tools.
</p>

<div className="grid gap-4">
<Input placeholder="Email Address"/>
<Input placeholder="Password"/>
<Button className="rounded-xl bg-blue-600 text-white">Login</Button>
</div>

</CardContent>
</Card>

</div>
</section>

{/* SUPPLIER PAGE */}
<section className="py-24 px-6">
<div className="max-w-6xl mx-auto">

<h2 className="text-3xl font-bold text-center mb-12">Supplier Acquisition</h2>

<div className="grid md:grid-cols-3 gap-8">

<Card className="rounded-2xl"><CardContent className="p-6"><h3 className="text-xl font-semibold mb-3">Authorized Distribution</h3><p className="text-gray-600">We partner with manufacturers and national distributors.</p></CardContent></Card>

<Card className="rounded-2xl"><CardContent className="p-6"><h3 className="text-xl font-semibold mb-3">Marketplace Expertise</h3><p className="text-gray-600">Strategic ecommerce distribution capabilities.</p></CardContent></Card>

<Card className="rounded-2xl"><CardContent className="p-6"><h3 className="text-xl font-semibold mb-3">Retail Expansion</h3><p className="text-gray-600">Helping brands grow national reach.</p></CardContent></Card>

</div>

</div>
</section>

{/* DISTRIBUTOR PARTNER */}
<section className="py-24 bg-gradient-to-r from-blue-600 to-orange-500 text-white px-6">

<div className="max-w-4xl mx-auto text-center">

<h2 className="text-4xl font-bold mb-6">Become A Distribution Partner</h2>

<p className="text-lg mb-8 opacity-90">
Strategic Commerce Group collaborates with manufacturers,
importers, and national distributors seeking expanded
market reach.
</p>

<Button className="rounded-2xl bg-white text-blue-700 px-8 py-6">Apply For Partnership</Button>

</div>

</section>

{/* WHOLESALE APPROVAL PAGE */}
<section className="py-24 px-6">
<div className="max-w-6xl mx-auto">

<h2 className="text-3xl font-bold text-center mb-12">Wholesale Compliance & Brand Protection</h2>

<div className="grid md:grid-cols-3 gap-8">

<Card className="rounded-2xl"><CardContent className="p-6"><h3 className="font-semibold">MAP Policy Compliance</h3><p className="text-gray-600">Strict adherence to manufacturer pricing policies.</p></CardContent></Card>

<Card className="rounded-2xl"><CardContent className="p-6"><h3 className="font-semibold">Authorized Supply Chains</h3><p className="text-gray-600">Products sourced only from verified distributors.</p></CardContent></Card>

<Card className="rounded-2xl"><CardContent className="p-6"><h3 className="font-semibold">Brand Integrity</h3><p className="text-gray-600">Protecting brand value across distribution channels.</p></CardContent></Card>

</div>

</div>
</section>

{/* WHY BRANDS PARTNER */}
<section className="py-24 px-6 bg-white">
<div className="max-w-6xl mx-auto">

<h2 className="text-3xl font-bold text-center mb-12">Why Brands Partner With Strategic Commerce Group</h2>

<div className="grid md:grid-cols-3 gap-8">

<Card className="rounded-2xl shadow">
<CardContent className="p-6">
<h3 className="text-xl font-semibold mb-3">Responsible Marketplace Distribution</h3>
<p className="text-gray-600">We work with manufacturers and authorized distributors to ensure responsible ecommerce distribution that protects brand value.</p>
</CardContent>
</Card>

<Card className="rounded-2xl shadow">
<CardContent className="p-6">
<h3 className="text-xl font-semibold mb-3">MAP & Brand Policy Compliance</h3>
<p className="text-gray-600">Strategic Commerce Group maintains strict adherence to manufacturer MAP policies and brand protection standards.</p>
</CardContent>
</Card>

<Card className="rounded-2xl shadow">
<CardContent className="p-6">
<h3 className="text-xl font-semibold mb-3">Scalable Distribution</h3>
<p className="text-gray-600">Our distribution infrastructure supports wholesale, retail, and ecommerce channels across North America.</p>
</CardContent>
</Card>

<Card className="rounded-2xl shadow">
<CardContent className="p-6">
<h3 className="text-xl font-semibold mb-3">Authorized Supply Chains</h3>
<p className="text-gray-600">All inventory is sourced from authorized distributors ensuring traceable procurement channels.</p>
</CardContent>
</Card>

<Card className="rounded-2xl shadow">
<CardContent className="p-6">
<h3 className="text-xl font-semibold mb-3">Retail & Ecommerce Expertise</h3>
<p className="text-gray-600">We specialize in retail expansion and ecommerce channel distribution for consumer brands.</p>
</CardContent>
</Card>

<Card className="rounded-2xl shadow">
<CardContent className="p-6">
<h3 className="text-xl font-semibold mb-3">Long-Term Brand Partnerships</h3>
<p className="text-gray-600">We focus on sustainable growth and long-term relationships with manufacturers and distributors.</p>
</CardContent>
</Card>

</div>

</div>
</section>

{/* SUPPLIER APPLICATION */}
<section className="py-24 px-6 bg-gradient-to-r from-blue-50 to-orange-50">
<div className="max-w-4xl mx-auto">

<Card className="rounded-2xl shadow-xl">
<CardContent className="p-10">

<h2 className="text-2xl font-bold text-center mb-6">Supplier & Distributor Partnership Application</h2>

<p className="text-center text-gray-600 mb-8">
Manufacturers and authorized distributors interested in partnering with Strategic Commerce Group may submit their information below.
</p>

<div className="grid gap-4">
<Input placeholder="Company Name"/>
<Input placeholder="Contact Name"/>
<Input placeholder="Email Address"/>
<Input placeholder="Brand / Product Lines"/>
<Button className="rounded-xl bg-blue-600 text-white">Submit Partnership Inquiry</Button>
</div>

</CardContent>
</Card>

</div>
</section>

{/* SUPPLY CHAIN STANDARDS */}
<section className="py-24 px-6 bg-white">
<div className="max-w-6xl mx-auto">

<h2 className="text-3xl font-bold text-center mb-12">Authorized Supply Chain & Procurement Standards</h2>

<p className="text-center text-gray-600 max-w-3xl mx-auto mb-12">
Strategic Commerce Group maintains strict procurement standards to ensure
product authenticity, brand protection, and responsible distribution across
retail and ecommerce channels.
</p>

<div className="grid md:grid-cols-3 gap-8">

<Card className="rounded-2xl shadow">
<CardContent className="p-6">
<h3 className="font-semibold text-lg mb-3">Authorized Distributor Sourcing</h3>
<p className="text-gray-600">Inventory is procured exclusively from authorized distributors, manufacturers, and verified wholesale partners.</p>
</CardContent>
</Card>

<Card className="rounded-2xl shadow">
<CardContent className="p-6">
<h3 className="font-semibold text-lg mb-3">Traceable Procurement</h3>
<p className="text-gray-600">Our procurement process maintains documentation and traceability for all inventory sources.</p>
</CardContent>
</Card>

<Card className="rounded-2xl shadow">
<CardContent className="p-6">
<h3 className="font-semibold text-lg mb-3">Brand Protection</h3>
<p className="text-gray-600">We partner with brands to ensure responsible distribution that protects pricing integrity and brand reputation.</p>
</CardContent>
</Card>

<Card className="rounded-2xl shadow">
<CardContent className="p-6">
<h3 className="font-semibold text-lg mb-3">MAP Policy Compliance</h3>
<p className="text-gray-600">Strategic Commerce Group supports manufacturer Minimum Advertised Price policies and channel compliance.</p>
</CardContent>
</Card>

<Card className="rounded-2xl shadow">
<CardContent className="p-6">
<h3 className="font-semibold text-lg mb-3">Quality Assurance</h3>
<p className="text-gray-600">Products are stored, handled, and distributed according to industry best practices.</p>
</CardContent>
</Card>

<Card className="rounded-2xl shadow">
<CardContent className="p-6">
<h3 className="font-semibold text-lg mb-3">Long‑Term Supplier Relationships</h3>
<p className="text-gray-600">We focus on sustainable partnerships with manufacturers and national distributors.</p>
</CardContent>
</Card>

</div>

</div>
</section>

{/* FOOTER */}}}
<footer className="py-12 text-center text-gray-500 text-sm">
© 2026 Strategic Commerce Group · strategiccommercegroup.com
</footer>

</div>
)
}
