import { CORE_CONCEPTS } from "./data";

import Header from "./Components/Header/Header";
import CoreConcept from "./Components/CoreConcept";
import TabButton from "./Components/TabButton";

function App() {
    function handleSelect() {
        console.log(`==Clicked==`);
    }

    return (
        <div>
            <Header />
            <main>
                <section id="core-concepts">
                    <h2>Core Concepts</h2>
                    <ul>
                        <CoreConcept
                            image={CORE_CONCEPTS[0].image}
                            title={CORE_CONCEPTS[0].title}
                            description={CORE_CONCEPTS[0].description}
                        />
                        <CoreConcept {...CORE_CONCEPTS[1]} />
                        <CoreConcept {...CORE_CONCEPTS[2]} />
                        <CoreConcept {...CORE_CONCEPTS[3]} />
                    </ul>
                </section>
                <section id="examples">
                    <h2>Examples</h2>

                    <menu>
                        <TabButton onSelect={handleSelect}>
                            Components
                        </TabButton>
                        <TabButton onSelect={handleSelect}>JSX</TabButton>
                        <TabButton onSelect={handleSelect}>Props</TabButton>
                        <TabButton onSelect={handleSelect}>State</TabButton>
                    </menu>
                    {}
                </section>
            </main>
        </div>
    );
}

export default App;
