import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";
import FactCheckCard from "@/components/FactCheckCard";

const Advisories = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedRegion, setSelectedRegion] = useState("All");

  const categories = ["All", "Health", "Disaster Relief", "Technology", "Politics", "Finance"];
  const regions = ["All", "Maharashtra", "Kerala", "Delhi", "Tamil Nadu", "Karnataka", "West Bengal"];

  const advisories = [
    {
      id: "1",
      myth: "Drinking hot water prevents coronavirus infection",
      fact: "There is no scientific evidence that drinking hot water prevents COVID-19. Follow WHO guidelines for proven prevention methods.",
      category: "Health",
      date: "March 15, 2025",
      region: "Maharashtra"
    },
    {
      id: "2",
      myth: "Flood relief is only available at government offices",
      fact: "Flood relief can be accessed through multiple channels including mobile apps, helpline numbers, and local community centers.",
      category: "Disaster Relief",
      date: "March 14, 2025",
      region: "Kerala"
    },
    {
      id: "3",
      myth: "5G towers cause health problems during natural disasters",
      fact: "5G technology has been thoroughly tested and deemed safe by international health organizations. It does not cause or worsen health issues.",
      category: "Technology",
      date: "March 13, 2025",
      region: "Delhi"
    },
    {
      id: "4",
      myth: "Government is hiding earthquake predictions",
      fact: "Earthquakes cannot be predicted. Government agencies monitor seismic activity and issue warnings when possible, but prediction is not scientifically possible.",
      category: "Disaster Relief",
      date: "March 12, 2025",
      region: "Tamil Nadu"
    },
    {
      id: "5",
      myth: "New tax will be imposed on bank transactions",
      fact: "No new tax on regular bank transactions has been announced. Always verify financial news from official government sources.",
      category: "Finance",
      date: "March 11, 2025",
      region: "Karnataka"
    },
    {
      id: "6",
      myth: "Wearing masks causes oxygen deficiency",
      fact: "Medical masks are designed to allow proper breathing. Healthcare workers wear them for hours safely. They do not cause oxygen deficiency.",
      category: "Health",
      date: "March 10, 2025",
      region: "West Bengal"
    }
  ];

  const filteredAdvisories = advisories.filter((advisory) => {
    const matchesSearch = 
      advisory.myth.toLowerCase().includes(searchQuery.toLowerCase()) ||
      advisory.fact.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || advisory.category === selectedCategory;
    const matchesRegion = selectedRegion === "All" || advisory.region === selectedRegion;
    
    return matchesSearch && matchesCategory && matchesRegion;
  });

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Verified Advisories</h1>
          <p className="text-lg text-muted-foreground mb-8">
            Browse all fact-checked advisories from across India
          </p>

          {/* Search Bar */}
          <div className="mb-8">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
              <Input
                type="text"
                placeholder="Search for rumors about floods, health alerts..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 py-6 text-base"
              />
            </div>
          </div>

          {/* Filters */}
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <div className="flex-1">
              <label className="text-sm font-medium mb-2 block">Category</label>
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <Button
                    key={category}
                    variant={selectedCategory === category ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedCategory(category)}
                  >
                    {category}
                  </Button>
                ))}
              </div>
            </div>

            <div className="flex-1">
              <label className="text-sm font-medium mb-2 block">Region</label>
              <div className="flex flex-wrap gap-2">
                {regions.map((region) => (
                  <Button
                    key={region}
                    variant={selectedRegion === region ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedRegion(region)}
                  >
                    {region}
                  </Button>
                ))}
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="mb-4">
            <p className="text-sm text-muted-foreground">
              Showing {filteredAdvisories.length} {filteredAdvisories.length === 1 ? 'advisory' : 'advisories'}
            </p>
          </div>

          {/* Advisory Cards */}
          <div className="grid md:grid-cols-2 gap-6">
            {filteredAdvisories.map((advisory) => (
              <FactCheckCard key={advisory.id} {...advisory} />
            ))}
          </div>

          {filteredAdvisories.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No advisories found matching your filters.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Advisories;
