import React, { useEffect, useState, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getHotels } from '../utils/api';
import HotelCard from '../components/hotel/HotelCard';
import SearchBar from '../components/booking/SearchBar';
import { FiFilter, FiChevronDown, FiX } from 'react-icons/fi';
import { amenityLabels, categoryLabels } from '../utils/helpers';
import './SearchPage.css';

const CATEGORIES = ['luxury', 'boutique', 'budget', 'resort', 'business', 'heritage', 'villa'];
const AMENITIES = ['wifi', 'pool', 'spa', 'gym', 'breakfast', 'parking', 'restaurant', 'bar', 'ac', 'concierge'];

export default function SearchPage() {
  const [searchParams] = useSearchParams();
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [pages, setPages] = useState(1);
  const [page, setPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);

  const [filters, setFilters] = useState({
    city: searchParams.get('city') || '',
    minPrice: '',
    maxPrice: '',
    category: searchParams.get('category') || '',
    amenities: [],
    sort: 'rating',
  });

  const fetchHotels = useCallback(async () => {
    setLoading(true);
    try {
      const params = { ...filters, page, limit: 12 };
      if (filters.amenities.length) params.amenities = filters.amenities.join(',');
      const { data } = await getHotels(params);
      setHotels(data.hotels);
      setTotal(data.total);
      setPages(data.pages);
    } catch (e) {
      setHotels([]);
    } finally {
      setLoading(false);
    }
  }, [filters, page]);

  useEffect(() => {
    document.title = `Hotels ${filters.city ? 'in ' + filters.city : ''} — ComfortZone`;
    fetchHotels();
  }, [fetchHotels]);

  const toggleAmenity = (a) => {
    setFilters(f => ({
      ...f,
      amenities: f.amenities.includes(a) ? f.amenities.filter(x => x !== a) : [...f.amenities, a]
    }));
    setPage(1);
  };

  const updateFilter = (key, val) => {
    setFilters(f => ({ ...f, [key]: val }));
    setPage(1);
  };

  const clearFilters = () => {
    setFilters({ city: '', minPrice: '', maxPrice: '', category: '', amenities: [], sort: 'rating' });
    setPage(1);
  };

  const activeFilterCount = [
    filters.category, filters.minPrice, filters.maxPrice,
    ...filters.amenities
  ].filter(Boolean).length;

  return (
    <div className="search-page">
      {/* Top search bar */}
      <div className="search-page-bar">
        <div className="container">
          <SearchBar compact />
        </div>
      </div>

      <div className="container search-page-body">
        {/* Sidebar */}
        <aside className={`filters-sidebar ${showFilters ? 'filters-open' : ''}`}>
          <div className="filters-header">
            <h3>Filters</h3>
            {activeFilterCount > 0 && (
              <button className="clear-filters" onClick={clearFilters}>
                Clear all ({activeFilterCount})
              </button>
            )}
            <button className="filters-close-btn" onClick={() => setShowFilters(false)}><FiX /></button>
          </div>

          {/* Sort */}
          <div className="filter-group">
            <h4>Sort By</h4>
            {[
              { val: 'rating', label: 'Top Rated' },
              { val: 'price-asc', label: 'Price: Low to High' },
              { val: 'price-desc', label: 'Price: High to Low' },
              { val: 'newest', label: 'Newest First' },
            ].map(opt => (
              <label key={opt.val} className="filter-radio">
                <input type="radio" name="sort" value={opt.val}
                  checked={filters.sort === opt.val}
                  onChange={() => updateFilter('sort', opt.val)} />
                <span>{opt.label}</span>
              </label>
            ))}
          </div>

          {/* Price */}
          <div className="filter-group">
            <h4>Price Per Night</h4>
            <div className="price-inputs">
              <input type="number" placeholder="Min ₹" className="form-input"
                value={filters.minPrice} onChange={e => updateFilter('minPrice', e.target.value)} />
              <span>–</span>
              <input type="number" placeholder="Max ₹" className="form-input"
                value={filters.maxPrice} onChange={e => updateFilter('maxPrice', e.target.value)} />
            </div>
          </div>

          {/* Category */}
          <div className="filter-group">
            <h4>Property Type</h4>
            {CATEGORIES.map(cat => (
              <label key={cat} className="filter-checkbox">
                <input type="checkbox" checked={filters.category === cat}
                  onChange={() => updateFilter('category', filters.category === cat ? '' : cat)} />
                <span>{categoryLabels[cat]}</span>
              </label>
            ))}
          </div>

          {/* Amenities */}
          <div className="filter-group">
            <h4>Amenities</h4>
            {AMENITIES.map(a => (
              <label key={a} className="filter-checkbox">
                <input type="checkbox" checked={filters.amenities.includes(a)}
                  onChange={() => toggleAmenity(a)} />
                <span>{amenityLabels[a]}</span>
              </label>
            ))}
          </div>
        </aside>

        {/* Results */}
        <div className="search-results">
          {/* Results header */}
          <div className="results-header">
            <div className="results-count">
              {loading ? 'Searching…' : `${total} hotel${total !== 1 ? 's' : ''} found${filters.city ? ' in ' + filters.city : ''}`}
            </div>
            <button className="mobile-filter-btn" onClick={() => setShowFilters(true)}>
              <FiFilter size={14} /> Filters {activeFilterCount > 0 && `(${activeFilterCount})`}
            </button>
          </div>

          {loading ? (
            <div className="results-grid">
              {Array(6).fill(0).map((_, i) => <div key={i} className="hotel-card-skeleton" style={{ height: 340 }} />)}
            </div>
          ) : hotels.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">🔍</div>
              <h3>No hotels found</h3>
              <p>Try adjusting your filters or searching a different city.</p>
              <button className="btn btn-outline" onClick={clearFilters}>Clear Filters</button>
            </div>
          ) : (
            <>
              <div className="results-grid">
                {hotels.map((hotel, i) => <HotelCard key={hotel._id} hotel={hotel} index={i} />)}
              </div>

              {/* Pagination */}
              {pages > 1 && (
                <div className="pagination">
                  <button className="btn btn-ghost btn-sm" disabled={page === 1} onClick={() => setPage(p => p - 1)}>← Prev</button>
                  <div className="page-nums">
                    {Array.from({ length: pages }, (_, i) => i + 1).map(p => (
                      <button key={p} className={`page-num ${page === p ? 'active' : ''}`} onClick={() => setPage(p)}>{p}</button>
                    ))}
                  </div>
                  <button className="btn btn-ghost btn-sm" disabled={page === pages} onClick={() => setPage(p => p + 1)}>Next →</button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
