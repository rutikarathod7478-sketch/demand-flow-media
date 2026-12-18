'use client';

import Link from 'next/link';
import { DigitalPresenter } from '@/components/digital-presenter/DigitalPresenter';
import { SECTION_EXPLANATIONS } from '@/components/digital-presenter/config/sections.config';
import { dispatchPresenterSectionEvent } from '@/components/digital-presenter/hooks/useSectionObserver';
import { Container } from '@/components/layout/Container';
import { Grid } from '@/components/layout/Grid';
import { Section } from '@/components/layout/Section';
import { Stack } from '@/components/layout/Stack';
import { Button } from '@/components/ui/Button';
import { Card, CardBody, CardFooter, CardHeader } from '@/components/ui/Card';
import { Heading, Text } from '@/components/ui/Typography';
import styles from './PresenterExperiencePage.module.css';

export function PresenterExperiencePage() {
  return (
    <Container size="default" data-testid="presenter-experience-root">
      <Section spacing="md">
        <Stack gap="4">
          <Stack direction="horizontal" justify="between" align="center" wrap>
            <Heading level={1} size="xl">
              DemandFlow Media — 3D Digital Presenter Integration
            </Heading>
            <Link href="/" className={styles.navLink}>
              Back to System Status
            </Link>
          </Stack>
          <Text variant="muted">
            Isolated integration harness demonstrating the 3D presenter entry experience
            (Manual &amp; AI modes), section-triggered explanations, lip-sync/audio
            controls, and non-blocking navigation.
          </Text>
        </Stack>
      </Section>

      <Section spacing="sm">
        <DigitalPresenter />
      </Section>

      <Section spacing="md" aria-label="Target Website Sections">
        <Stack gap="4">
          <Heading level={2} size="md">
            Navigable Website Sections (Manual Mode Triggers)
          </Heading>
          <Grid columns={2} gap="6">
            {SECTION_EXPLANATIONS.map((sec) => (
              <section
                key={sec.sectionId}
                id={sec.sectionId}
                data-presenter-section={sec.sectionId}
              >
                <Card padding="md">
                  <CardHeader>
                    <Heading level={3} size="sm">
                      {sec.title}
                    </Heading>
                  </CardHeader>
                  <CardBody>
                    <Text variant="muted">{sec.script}</Text>
                  </CardBody>
                  <CardFooter>
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => dispatchPresenterSectionEvent(sec.sectionId)}
                    >
                      Trigger Presenter for {sec.sectionId}
                    </Button>
                  </CardFooter>
                </Card>
              </section>
            ))}
          </Grid>
        </Stack>
      </Section>
    </Container>
  );
}
