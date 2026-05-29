import React from 'react';
import { Link } from 'react-router';
import Seo from '../seo/Seo';

export default function NotFound() {
  return (
    <div className="page notfound">
      <Seo
        title="Page Not Found | Comfort Inn & Suites Hershey-Harrisburg"
        description="The page you're looking for has checked out. Return to the Comfort Inn & Suites Hershey-Harrisburg home page."
        path="/404"
        noindex
      />
      <div className="eyebrow">Error 404</div>
      <h1 className="serif">Page Not Found</h1>
      <p>The page you're looking for has checked out. Let's get you back home.</p>
      <Link className="btn btn-book" to="/">
        Return Home
      </Link>
    </div>
  );
}
