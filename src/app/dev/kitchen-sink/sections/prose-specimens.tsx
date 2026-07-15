import { Specimen, SpecimenRow, SpecimenStack } from '@/app/dev/kitchen-sink/specimen';
import { Prose } from '@/components/ui/prose';

/**
 * The sample below is deliberately dense — heading, paragraph, link, list,
 * blockquote, code, rule, figure. Prose is the one component whose bugs are
 * invisible until an element nobody sampled shows up in a real blog post.
 */
function ProseSample() {
  return (
    <>
      <h2>Why we build on boring technology</h2>
      <p>
        A dependency is a promise to keep something working for as long as the product lives. We
        take that seriously, which is why the stack under Dairy360 looks unfashionable and reads
        clearly at 3am.
      </p>
      <p>
        The rule we apply is simple: a library earns its place by removing more work than it adds.
        Most do not. See <a href="#card">how this shows up in the card layer</a>.
      </p>
      <h3>What that rules out</h3>
      <ul>
        <li>Anything that needs a codemod to upgrade a minor version.</li>
        <li>
          Anything whose <code>peerDependencies</code> pin our framework.
        </li>
        <li>Anything we cannot read the source of in an afternoon.</li>
      </ul>
      <blockquote>The best time to remove a dependency is before you add it.</blockquote>
      <h3>What it rules in</h3>
      <ol>
        <li>Postgres, because it has outlived every ORM we have used with it.</li>
        <li>
          The platform, wherever it is <strong>good enough</strong> — native <code>details</code>,
          native <code>select</code>.
        </li>
      </ol>
      <hr />
      <figure>
        <pre>
          <code>{'const answer = platform.alreadyDoesThis()\n  ? nothing\n  : write(it);'}</code>
        </pre>
        <figcaption>The decision, as code.</figcaption>
      </figure>
    </>
  );
}

export function ProseSpecimens() {
  return (
    <SpecimenStack>
      <SpecimenRow title="size — default">
        <Specimen label="blog body, legal pages">
          <Prose>
            <ProseSample />
          </Prose>
        </Specimen>
      </SpecimenRow>

      <SpecimenRow title="size — lg">
        <Specimen label="product overview, about page">
          <Prose size="lg">
            <p>
              We are a product company that also does engineering work. The products came first and
              they still set the standard: if we would not ship it under our own name, we do not
              ship it under yours.
            </p>
            <p>
              Only the body step changes between sizes. Headings, rules and captions hold their
              scale, because a larger measure is a reading decision, not a hierarchy one.
            </p>
          </Prose>
        </Specimen>
      </SpecimenRow>
    </SpecimenStack>
  );
}
