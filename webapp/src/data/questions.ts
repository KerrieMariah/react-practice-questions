export interface Question {
  title: string
  slug: string
  ranking: number
  section: string
  companies: string[]
}

export const sections = ['all', 'basics', 'hooks', 'intermediate', 'advanced', 'patterns', 'internals']

export const questions: Question[] = [
  { title: 'What is React? Describe the benefits of React', slug: 'what-is-react-describe-the-benefits-of-react', ranking: 10, section: 'basics', companies: [] },
  { title: 'What is the difference between React Node, React Element, and a React Component?', slug: 'what-is-the-difference-between-react-node-react-element-and-a-react-component', ranking: 20, section: 'basics', companies: [] },
  { title: 'What is JSX and how does it work?', slug: 'what-is-jsx-and-how-does-it-work', ranking: 30, section: 'basics', companies: [] },
  { title: 'What is the difference between state and props in React?', slug: 'what-is-the-difference-between-state-and-props-in-react', ranking: 40, section: 'basics', companies: [] },
  { title: 'What is the purpose of the `key` prop in React?', slug: 'what-is-the-purpose-of-the-key-prop-in-react', ranking: 50, section: 'basics', companies: [] },
  { title: 'What is the consequence of using array indices as the value for `key`s in React?', slug: 'what-is-the-consequence-of-using-array-indices-as-the-value-for-key-s-in-react', ranking: 60, section: 'basics', companies: [] },
  { title: 'What is the difference between controlled and uncontrolled React Components?', slug: 'what-is-the-difference-between-controlled-and-uncontrolled-react-components', ranking: 70, section: 'basics', companies: [] },
  { title: 'What are some pitfalls about using context in React?', slug: 'what-are-some-pitfalls-about-using-context-in-react', ranking: 80, section: 'basics', companies: [] },
  { title: 'What are the benefits of using hooks in React?', slug: 'what-are-the-benefits-of-using-hooks-in-react', ranking: 90, section: 'hooks', companies: [] },
  { title: 'What are the rules of React hooks?', slug: 'what-are-the-rules-of-react-hooks', ranking: 100, section: 'hooks', companies: [] },
  { title: 'What is the difference between `useEffect` and `useLayoutEffect` in React?', slug: 'what-is-the-difference-between-useeffect-and-uselayouteffect-in-react', ranking: 110, section: 'hooks', companies: [] },
  { title: 'What is the purpose of callback function argument format of `setState()` in React and when should it be used?', slug: 'what-is-the-purpose-of-callback-function-argument-format-of-setstate-in-react-and-when-should-it-be-used', ranking: 120, section: 'hooks', companies: [] },
  { title: 'What does the dependency array of `useEffect` affect?', slug: 'what-does-the-dependency-array-of-useeffect-affect', ranking: 130, section: 'hooks', companies: [] },
  { title: 'What is the `useRef` hook in React and when should it be used?', slug: 'what-is-the-useref-hook-in-react-and-when-should-it-be-used', ranking: 140, section: 'hooks', companies: [] },
  { title: 'What is the `useCallback` hook in React and when should it be used?', slug: 'what-is-the-usecallback-hook-in-react-and-when-should-it-be-used', ranking: 150, section: 'hooks', companies: [] },
  { title: 'What is the `useMemo` hook in React and when should it be used?', slug: 'what-is-the-usememo-hook-in-react-and-when-should-it-be-used', ranking: 160, section: 'hooks', companies: [] },
  { title: 'What is the `useReducer` hook in React and when should it be used?', slug: 'what-is-the-usereducer-hook-in-react-and-when-should-it-be-used', ranking: 170, section: 'hooks', companies: [] },
  { title: 'What is the `useId` hook in React and when should it be used?', slug: 'what-is-the-useid-hook-in-react-and-when-should-it-be-used', ranking: 180, section: 'hooks', companies: [] },
  { title: 'What does re-rendering mean in React?', slug: 'what-does-re-rendering-mean-in-react', ranking: 190, section: 'intermediate', companies: [] },
  { title: 'What are React Fragments used for?', slug: 'what-are-react-fragments-used-for', ranking: 200, section: 'intermediate', companies: [] },
  { title: 'What is `forwardRef()` in React used for?', slug: 'what-is-forwardref-in-react-used-for', ranking: 210, section: 'intermediate', companies: [] },
  { title: "How do you reset a component's state in React?", slug: 'how-do-you-reset-a-components-state-in-react', ranking: 220, section: 'intermediate', companies: [] },
  { title: 'Why does React recommend against mutating state?', slug: 'why-does-react-recommend-against-mutating-state', ranking: 230, section: 'intermediate', companies: [] },
  { title: 'What are error boundaries in React for?', slug: 'what-are-error-boundaries-in-react-for', ranking: 240, section: 'intermediate', companies: [] },
  { title: 'How do you test React applications?', slug: 'how-do-you-test-react-applications', ranking: 250, section: 'intermediate', companies: [] },
  { title: 'Explain what React hydration is', slug: 'explain-what-react-hydration-is', ranking: 260, section: 'advanced', companies: [] },
  { title: 'What are React Portals used for?', slug: 'what-are-react-portals-used-for', ranking: 270, section: 'advanced', companies: [] },
  { title: 'How do you debug React applications?', slug: 'how-do-you-debug-react-applications', ranking: 280, section: 'advanced', companies: [] },
  { title: 'What is React strict mode and what are its benefits?', slug: 'what-is-react-strict-mode-and-what-are-its-benefits', ranking: 290, section: 'advanced', companies: [] },
  { title: 'How do you localize React applications?', slug: 'how-do-you-localize-react-applications', ranking: 300, section: 'advanced', companies: [] },
  { title: 'What is code splitting in a React application?', slug: 'what-is-code-splitting-in-a-react-application', ranking: 310, section: 'advanced', companies: [] },
  { title: 'How would one optimise the performance of React contexts to reduce rerenders?', slug: 'how-would-one-optimize-the-performance-of-react-contexts-to-reduce-rerenders', ranking: 320, section: 'advanced', companies: ['TikTok'] },
  { title: 'What are higher order components in React?', slug: 'what-are-higher-order-components-in-react', ranking: 330, section: 'patterns', companies: [] },
  { title: 'What is the Flux pattern and what are its benefits?', slug: 'what-is-the-flux-pattern-and-what-are-its-benefits', ranking: 340, section: 'patterns', companies: [] },
  { title: 'Explain one-way data flow of React and its benefits', slug: 'explain-one-way-data-flow-of-react-and-its-benefits', ranking: 350, section: 'patterns', companies: [] },
  { title: 'How do you handle asynchronous data loading in React applications?', slug: 'how-do-you-handle-asynchronous-data-loading-in-react-applications', ranking: 360, section: 'patterns', companies: [] },
  { title: 'Explain server-side rendering of React applications and its benefits?', slug: 'explain-server-side-rendering-of-react-applications-and-its-benefits', ranking: 370, section: 'patterns', companies: [] },
  { title: 'Explain static generation of React applications and its benefits?', slug: 'explain-static-generation-of-react-applications-and-its-benefits', ranking: 380, section: 'patterns', companies: ['OKX'] },
  { title: 'Explain the presentational vs container component pattern in React', slug: 'explain-the-presentational-vs-container-component-pattern-in-react', ranking: 390, section: 'patterns', companies: ['OKX'] },
  { title: 'What are some common pitfalls when doing data fetching in React?', slug: 'what-are-some-common-pitfalls-when-doing-data-fetching-in-react', ranking: 400, section: 'patterns', companies: [] },
  { title: 'What are render props in React and what are they for?', slug: 'what-are-render-props-in-react-and-what-are-they-for', ranking: 410, section: 'patterns', companies: [] },
  { title: 'What are some React anti-patterns?', slug: 'what-are-some-react-anti-patterns', ranking: 420, section: 'patterns', companies: [] },
  { title: 'How do you decide between using React state, context, and external state managers?', slug: 'how-do-you-decide-between-using-react-state-context-and-external-state-managers', ranking: 430, section: 'patterns', companies: [] },
  { title: 'Explain the composition pattern in React', slug: 'explain-the-composition-pattern-in-react', ranking: 440, section: 'patterns', companies: [] },
  { title: 'What is virtual DOM in React?', slug: 'what-is-virtual-dom-in-react', ranking: 450, section: 'internals', companies: [] },
  { title: 'How does virtual DOM in React work? What are its benefits and downsides?', slug: 'how-does-virtual-dom-in-react-work-what-are-its-benefits-and-downsides', ranking: 460, section: 'internals', companies: ['OKX', 'TikTok'] },
  { title: 'What is React Fiber and how is it an improvement over the previous approach?', slug: 'what-is-react-fiber-and-how-is-it-an-improvement-over-the-previous-approach', ranking: 470, section: 'internals', companies: [] },
  { title: 'What is reconciliation in React?', slug: 'what-is-reconciliation-in-react', ranking: 480, section: 'internals', companies: [] },
  { title: 'What is React Suspense and what does it enable?', slug: 'what-is-react-suspense-and-what-does-it-enable', ranking: 490, section: 'internals', companies: [] },
  { title: 'Explain what happens when `setState` is called in React', slug: 'explain-what-happens-when-setstate-is-called-in-react', ranking: 500, section: 'internals', companies: [] },
]
