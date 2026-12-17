import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import PropertySearch from "../../components/property/PropertySearch";
import PropertyFilters from "../../components/property/PropertyFilters";
import PropertyGrid from "../../components/property/PropertyGrid";
import Pagination from "../../components/common/Pagination";

const BANNER_BG_IMAGE =
  "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=85";

const FALLBACK_IMAGES = {
  villa:
    "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1000&q=80",
  apartment:
    "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=80",
  commercial:
    "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=80",
  plot:
    "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1000&q=80",
};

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
    images: [
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1000&q=80",
    ],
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
    images: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=80",
    ],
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
    images: [
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=80",
    ],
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
    images: [
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80",
    ],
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
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1000&q=80",
    ],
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
    images: [
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=80",
    ],
  },
];

const QUICK_CATEGORIES = [
  { label: "All Properties", propertyType: "", purpose: "" },
  { label: "Villas", propertyType: "villa", purpose: "" },
  { label: "Penthouses & Flats", propertyType: "apartment", purpose: "" },
  { label: "Commercial", propertyType: "commercial", purpose: "" },
  { label: "Plots", propertyType: "plot", purpose: "" },
  { label: "For Rent", propertyType: "", purpose: "For Rent" },
];

const PAGE_SIZE = 4;

export default function Properties() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [currentPage, setCurrentPage] = useState(1);
  const [favoriteIds, setFavoriteIds] = useState([]);
  const [compactGrid, setCompactGrid] = useState(false);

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

  useEffect(() => {
    setCurrentPage(1);
  }, [searchParams]);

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
        const matchesLoc = item.location.toLowerCase().includes(q);
        const matchesTitle = item.title.toLowerCase().includes(q);
        if (!matchesLoc && !matchesTitle) return false;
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

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProperties.length / PAGE_SIZE)
  );
  const safePage = Math.min(currentPage, totalPages);

  const paginatedProperties = useMemo(() => {
    const slice = filteredProperties.slice(
      (safePage - 1) * PAGE_SIZE,
      safePage * PAGE_SIZE
    );
    return slice.map((item) => {
      const validImages =
        Array.isArray(item.images) && item.images.length > 0
          ? item.images
          : [FALLBACK_IMAGES[item.propertyType] || FALLBACK_IMAGES.villa];
      return {
        ...item,
        image: validImages[0],
        images: validImages,
      };
    });
  }, [filteredProperties, safePage]);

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
      <div className="tn-page-banner tn-props-hero-banner">
        <img
          src={BANNER_BG_IMAGE}
          alt=""
          aria-hidden="true"
          className="tn-props-hero-bg"
        />
        <div className="tn-props-hero-scrim" aria-hidden="true" />

        <div className="tn-container tn-props-hero-content">
          <div className="tn-props-hero-heading">
            <span className="tn-section-kicker">Trades Nexus Portfolio</span>
            <h1>Properties &amp; Developments</h1>
            <p>
              Browse verified residences, commercial spaces, and prime plots
              across Islamabad.
            </p>
          </div>

          <div className="tn-properties-search-bar tn-properties-search-bar--centered">
            <PropertySearch
              variant="inline"
              initialValues={{
                location: filters.location,
                propertyType: filters.propertyType,
                minPrice: filters.minPrice,
                maxPrice: filters.maxPrice,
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

      <section className="tn-section tn-props-main-section">
        <div className="tn-container">
          {/* Interactive Quick Category Pills */}
          <div
            className="tn-props-quick-pills"
            role="group"
            aria-label="Quick property categories"
          >
            {QUICK_CATEGORIES.map((cat) => {
              const isActive =
                filters.propertyType.toLowerCase() ===
                  cat.propertyType.toLowerCase() &&
                filters.purpose.toLowerCase() === cat.purpose.toLowerCase();

              return (
                <button
                  key={cat.label}
                  type="button"
                  className={`tn-props-pill ${isActive ? "is-active" : ""}`}
                  onClick={() =>
                    applyParams({
                      ...filters,
                      propertyType: cat.propertyType,
                      purpose: cat.purpose,
                    })
                  }
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="tn-properties-layout">
            <PropertyFilters
              filters={filters}
              onChange={(next) => applyParams(next)}
              onReset={handleReset}
            />

            <div
              className={`tn-properties-results ${
                compactGrid ? "is-three-col" : ""
              }`}
            >
              <div className="tn-results-meta">
                <span>
                  Showing <strong>{filteredProperties.length}</strong>{" "}
                  {filteredProperties.length === 1 ? "property" : "properties"}
                </span>
                {favoriteIds.length > 0 && (
                  <span className="tn-results-saved">
                    · <strong>{favoriteIds.length}</strong> saved
                  </span>
                )}

                <button
                  type="button"
                  className="tn-grid-density-btn"
                  onClick={() => setCompactGrid((prev) => !prev)}
                >
                  {compactGrid ? "2-Col View" : "3-Col View"}
                </button>
              </div>

              <PropertyGrid
                properties={paginatedProperties}
                favoriteIds={favoriteIds}
                onToggleFavorite={handleToggleFavorite}
                emptyActionLabel="Reset Filters"
                onEmptyAction={handleReset}
              />

              <Pagination
                currentPage={safePage}
                totalPages={totalPages}
                onPageChange={(page) => {
                  setCurrentPage(page);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}