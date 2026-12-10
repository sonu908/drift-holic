import { CloseOutlined, SearchOutlined } from '@ant-design/icons';
import PropType from 'prop-types';
import React, { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory } from 'react-router-dom';
import {
  addRecentSearch, clearRecentSearch, removeSelectedRecent
} from '@/redux/actions/filterActions';

/**
 * Search input with recent searches. By default it navigates to the search
 * results page; pass `onSearch` to handle the keyword yourself instead.
 */
const SearchBar = ({ autoFocus, onSearch, onDone }) => {
  const [value, setValue] = useState('');
  const [showRecent, setShowRecent] = useState(false);
  const recent = useSelector((state) => state.filter.recent);
  const dispatch = useDispatch();
  const history = useHistory();
  const ref = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (autoFocus && inputRef.current) inputRef.current.focus();
  }, [autoFocus]);

  useEffect(() => {
    const onClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setShowRecent(false);
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const search = (keyword) => {
    const key = keyword.trim();
    setShowRecent(false);

    if (onSearch) {
      onSearch(key);
    } else if (key) {
      dispatch(addRecentSearch(key));
      history.push(`/search/${encodeURIComponent(key.toLowerCase())}`);
    }
    if (inputRef.current) inputRef.current.blur();
    if (onDone) onDone();
  };

  const onSubmit = (e) => {
    e.preventDefault();
    search(value);
  };

  const showDropdown = showRecent && !onSearch && recent.length > 0;

  return (
    <div className="searchbar" ref={ref}>
      <form className="searchbar-form" onSubmit={onSubmit} role="search">
        <SearchOutlined className="searchbar-icon" />
        <input
          ref={inputRef}
          aria-label="Search products"
          className="searchbar-input"
          onChange={(e) => setValue(e.target.value.trimStart())}
          onFocus={() => setShowRecent(true)}
          placeholder="Search RC cars, crawlers, parts..."
          type="search"
          value={value}
        />
        <button className="button button-small searchbar-submit" type="submit">
          Search
        </button>
      </form>
      {showDropdown && (
        <div className="searchbar-recent">
          <div className="searchbar-recent-header">
            <span>Recent searches</span>
            <button className="button-link" onClick={() => dispatch(clearRecentSearch())} type="button">
              Clear
            </button>
          </div>
          {recent.map((item) => (
            <div className="searchbar-recent-item" key={item}>
              <button className="searchbar-recent-keyword" onClick={() => search(item)} type="button">
                {item}
              </button>
              <button
                aria-label={`Remove ${item}`}
                className="searchbar-recent-remove"
                onClick={() => dispatch(removeSelectedRecent(item))}
                type="button"
              >
                <CloseOutlined />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

SearchBar.defaultProps = {
  autoFocus: false,
  onSearch: undefined,
  onDone: undefined
};

SearchBar.propTypes = {
  autoFocus: PropType.bool,
  onSearch: PropType.func,
  onDone: PropType.func
};

export default SearchBar;
