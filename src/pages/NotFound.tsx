import React from 'react';
import { Link } from 'react-router';

export default function NotFound() {
  return (
    <div className="page notfound">
      <div className="eyebrow">Error 404</div>
      <h1 className="serif">Page Not Found</h1>
      <p>The page you're looking for has checked out. Let's get you back home.</p>
      <Link className="btn btn-book" to="/">
        Return Home
      </Link>
    </div>
  );
}
