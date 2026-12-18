// @vitest-environment jsdom
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { Container } from './layout/Container';
import { Grid } from './layout/Grid';
import { OptimizedImage } from './media/OptimizedImage';
import { Button } from './ui/Button';
import { Card, CardBody, CardFooter, CardHeader } from './ui/Card';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

describe('Frontend Primitives & Responsive Layouts', () => {
  afterEach(() => {
    cleanup();
  });

  it('applies distinct scoped size classes on Container and responsive rules in CSS', () => {
    const { container } = render(
      <>
        <Container size="narrow" data-testid="c-narrow">
          Narrow
        </Container>
        <Container size="wide" data-testid="c-wide">
          Wide
        </Container>
      </>,
    );

    const narrowClass = screen.getByTestId('c-narrow').className;
    const wideClass = screen.getByTestId('c-wide').className;
    expect(narrowClass).not.toBe(wideClass);
    expect(container.querySelectorAll('div').length).toBe(2);

    const containerCss = fs.readFileSync(
      path.join(__dirname, 'layout', 'Container.module.css'),
      'utf8',
    );
    const gridCss = fs.readFileSync(
      path.join(__dirname, 'layout', 'Grid.module.css'),
      'utf8',
    );
    expect(containerCss).toMatch(/@media\s*\(min-width:\s*768px\)/);
    expect(gridCss).toMatch(/@media\s*\(min-width:\s*640px\)/);
    expect(gridCss).toMatch(/@media\s*\(min-width:\s*1024px\)/);
  });

  it('renders Grid column presets and Card subcomponents cleanly', () => {
    render(
      <Grid columns={3} gap="6">
        <Card padding="sm" elevated>
          <CardHeader>Header</CardHeader>
          <CardBody>Body</CardBody>
          <CardFooter>Footer</CardFooter>
        </Card>
      </Grid>,
    );

    expect(screen.getByText('Header')).toBeTruthy();
    expect(screen.getByText('Body')).toBeTruthy();
    expect(screen.getByText('Footer')).toBeTruthy();
  });

  it('disables Button and exposes aria-busy when isLoading is true', () => {
    render(<Button isLoading>Submitting</Button>);
    const btn = screen.getByRole('button', { name: 'Submitting' });
    expect((btn as HTMLButtonElement).disabled).toBe(true);
    expect(btn.getAttribute('aria-busy')).toBe('true');
  });

  it('renders OptimizedImage and switches to accessible fallback on load error', () => {
    render(
      <OptimizedImage
        asset={{
          id: 'test-asset',
          src: '/images/foundation-placeholder.svg',
          alt: 'Test placeholder',
          width: 640,
          height: 360,
          mimeType: 'image/svg+xml',
        }}
      />,
    );

    const img = screen.getByAltText('Test placeholder');
    fireEvent.error(img);
    expect(screen.getByRole('img', { name: 'Test placeholder' }).textContent).toContain(
      'Asset unavailable: test-asset',
    );
  });
});
