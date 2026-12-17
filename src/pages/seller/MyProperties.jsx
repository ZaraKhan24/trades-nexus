import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import PropertySearch from "../../components/property/PropertySearch";
import PropertyFilters from "../../components/property/PropertyFilters";
import PropertyGrid from "../../components/property/PropertyGrid";
import Pagination from "../../components/common/Pagination";

const ALL_PROPERTIES = [
  {
    _id: "prop-1",
    title: "The Crestline Glass Villa",
    location: "E-11/3, Islamabad",
    price: 95000000,
    currency: "PKR",
    propertyType: "villa",
    purpose: "For Sale",
    bedrooms: 6,
    bathrooms: 7,
    area: 1,
    areaUnit: "Kanal",
    featured: true,
    images: ["/images/properties/villa-1.jpg"],
  },
  {
    _id: "prop-2",
    title: "Nexus Sky Penthouse",
    location: "F-7, Islamabad",
    price: 68000000,
    currency: "PKR",
    propertyType: "apartment",
    purpose: "For Sale",
    bedrooms: 4,
    bathrooms: 5,
    area: 4200,
    areaUnit: "Sq. Ft.",
    featured: true,
    images: ["/images/properties/penthouse-1.jpg"],
  },
  {
    _id: "prop-3",
    title: "IK Corporate Commercial Suite",
    location: "E-11/3, Islamabad",
    price: 42000000,
    currency: "PKR",
    propertyType: "commercial",
    purpose: "For Sale",
    area: 2800,
    areaUnit: "Sq. Ft.",
    featured: false,
    images: ["/images/properties/commercial-1.jpg"],
  },
  {
    _id: "prop-4",
    title: "Margalla Ridge Corner Plot",
    location: "DHA Phase 2, Islamabad",
    price: 24000000,
    currency: "PKR",
    propertyType: "plot",
    purpose: "For Sale",
    area: 10,
    areaUnit: "Marla",
    featured: false,
    images: ["/images/properties/plot-1.jpg"],
  },
  {
    _id: "prop-5",
    title: "Diplomatic Enclave Residence",
    location: "F-6, Islamabad",
    price: 380000,
    currency: "PKR",
    propertyType: "villa",
    purpose: "For Rent",
    bedrooms: 5,
    bathrooms: 6,
    area: 16,
    areaUnit: "Marla",
    featured: true,
    images: ["/images/properties/villa-2.jpg"],
  },
  {
    _id: "prop-6",
    title: "Gulberg Boulevard Retail Floor",
    location: "Gulberg Greens, Islamabad",
    price: 54000000,
    currency: "PKR",
    propertyType: "commercial",
    purpose: "For Sale",
    area: 3600,
    areaUnit: "Sq. Ft.",
    featured: false,
    images: ["/images/properties/commercial-2.jpg"],
  },
];

const PAGE_SIZE = 4;

export default function Properties() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [currentPage, setCurrentPage] = useState(1);
  const [favoriteIds, setFavoriteIds] = useState([]);

  const filters = useMemo(
    () => ({
      location: searchParams.get("location") || "",
      propertyType:
        searchParams.get("propertyType") || searchParams.get("type") || "",
      purpose: searchParams.get("purpose") || "",
      bedrooms: searchParams.get("bedrooms") || "",
      minPrice: searchParams.get("minPrice") || "",
      maxPrice: searchParams.get("maxPrice") || "",
      sortBy: searchParams.get("sortBy") || "newest",
    }),
    [searchParams]
  );

  const applyParams = (nextObj) => {
    const params = new URLSearchParams();
    Object.entries(nextObj).forEach(([key, val]) => {
      if (val !== undefined && val !== null && String(val).trim() !== "") {
        params.set(key, String(val).trim());
      }
    });
    setSearchParams(params);
    setCurrentPage(1);
  };

  const handleReset = () => {
    setSearchParams(new URLSearchParams());
    setCurrentPage(1);
  };

  const filteredProperties = useMemo(() => {
    const list = ALL_PROPERTIES.filter((item) => {
      if (filters.location) {
        const q = filters.location.toLowerCase();
        if (!item.location.toLowerCase().includes(q)) return false;
      }
      if (filters.propertyType) {
        if (
          item.propertyType.toLowerCase() !==
          filters.propertyType.toLowerCase()
        ) {
          return false;
        }
      }
      if (filters.purpose) {
        if (
          item.purpose.toLowerCase().replace(/\s+/g, "") !==
          filters.purpose.toLowerCase().replace(/\s+/g, "")
        ) {
          return false;
        }
      }
      if (filters.bedrooms) {
        if ((item.bedrooms || 0) < Number(filters.bedrooms)) return false;
      }
      if (filters.minPrice) {
        if (Number(item.price) < Number(filters.minPrice)) return false;
      }
      if (filters.maxPrice) {
        if (Number(item.price) > Number(filters.maxPrice)) return false;
      }
      return true;
    });

    if (filters.sortBy === "price_asc") {
      return [...list].sort((a, b) => Number(a.price) - Number(b.price));
    }
    if (filters.sortBy === "price_desc") {
      return [...list].sort((a, b) => Number(b.price) - Number(a.price));
    }
    return list;
  }, [filters]);

  const totalPages = Math.max(1, Math.ceil(filteredProperties.length / PAGE_SIZE));
  const paginatedProperties = filteredProperties.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  const handleToggleFavorite = (propId) => {
    if (!propId) return;
    setFavoriteIds((prev) =>
      prev.includes(propId)
        ? prev.filter((id) => id !== propId)
        : [...prev, propId]
    );
  };

  return (
    <div className="tn-public-page tn-properties-page">
      <div className="tn-page-banner">
        <div className="tn-container">
          <span className="tn-section-kicker">Trades Nexus Portfolio</span>
          <h1>Properties &amp; Developments</h1>
          <p>
            Browse verified residences, commercial spaces, and prime plots.
          </p>
          <div className="tn-properties-search-bar">
            <PropertySearch
              variant="inline"
              initialValues={{
                location: filters.location,
                propertyType: filters.propertyType,
              }}
              onSearch={(searchPayload) =>
                applyParams({
                  ...filters,
                  location: searchPayload.location,
                  propertyType: searchPayload.propertyType,
                  minPrice: searchPayload.minPrice,
                  maxPrice: searchPayload.maxPrice,
                })
              }
            />
          </div>
        </div>
      </div>

      <section className="tn-section">
        <div className="tn-container tn-properties-layout">
          <PropertyFilters
            filters={filters}
            onChange={(next) => applyParams(next)}
            onReset={handleReset}
          />

          <div className="tn-properties-results">
            <div className="tn-results-meta">
              <span>
                Showing <strong>{filteredProperties.length}</strong>{" "}
                {filteredProperties.length === 1 ? "property" : "properties"}
              </span>
            </div>

            <PropertyGrid
              properties={paginatedProperties}
              favoriteIds={favoriteIds}
              onToggleFavorite={handleToggleFavorite}
              emptyActionLabel="Reset Filters"
              onEmptyAction={handleReset}
            />

            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={(page) => {
                setCurrentPage(page);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            />
          </div>
        </div>
      </section>
    </div>
  );
}