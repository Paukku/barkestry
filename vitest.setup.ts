import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

// Without this, components of earlier tests would stay on the page.
afterEach(cleanup);
