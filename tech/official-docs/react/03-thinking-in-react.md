# Thinking in React: 컴포넌트, 정적 화면, 상태

확인일: 2027-01-02

공식 출처:

- https://react.dev/learn/thinking-in-react

[Thinking in React](https://react.dev/learn/thinking-in-react)는 검색 가능한 상품 표를 React로 만드는 사고 과정을 다섯 단계로 안내한다. 먼저 UI를 컴포넌트로 나누고, 각 컴포넌트의 시각적 상태를 적고, 데이터가 흐르도록 연결한다.

## 1. UI를 컴포넌트 계층으로 나누기

목업의 모든 컴포넌트와 하위 컴포넌트에 상자를 그리고 이름을 붙인다. 나누는 기준은 관심사 분리, CSS 선택자, 디자인 레이어가 될 수 있다. JSON이 잘 짜여 있으면 UI 구조와 데이터 모델이 같은 모양을 가지는 경우가 많다.

이 화면의 컴포넌트는 다섯이다.

1. `FilterableProductTable`: 앱 전체
2. `SearchBar`: 사용자 입력
3. `ProductTable`: 입력에 따라 목록을 보여 주고 거른다
4. `ProductCategoryRow`: 카테고리 제목
5. `ProductRow`: 상품 한 줄

표 헤더는 `ProductTable` 안에 둔다. 헤더가 복잡해지면 `ProductTableHeader`로 뺄 수 있다. 계층은 다음과 같다.

- `FilterableProductTable`
  - `SearchBar`
  - `ProductTable`
    - `ProductCategoryRow`
    - `ProductRow`

## 2. React로 정적 버전 만들기

데이터 모델로 UI를 렌더하는 정적 버전을 먼저 만든다. 정적 버전은 타이핑이 많고, 상호작용은 생각이 많다. 정적 버전에서는 props로 데이터를 넘긴다. 아직 상태를 쓰지 않는다. 상태는 시간에 따라 바뀌는 상호작용에만 쓴다.

단순한 예는 위에서 아래로, 큰 프로젝트는 아래에서 위로 만드는 편이 쉽다고 페이지가 적는다.

```jsx
function ProductRow({ product }) {
  const name = product.stocked ? product.name :
    <span style={{ color: 'red' }}>
      {product.name}
    </span>;

  return (
    <tr>
      <td>{name}</td>
      <td>{product.price}</td>
    </tr>
  );
}
```

데이터는 위 컴포넌트에서 아래로 흐른다. 이것을 단방향 데이터 흐름이라고 한다. 이 단계에서는 상태 값을 쓰지 말라고 페이지가 강조한다.

## 3. 최소한의 완전한 UI 상태 찾기

UI를 상호작용하게 하려면 상태를 쓴다. 상태는 앱이 기억해야 하는 최소의 변하는 데이터다. 상태를 구조화할 때 가장 중요한 원칙은 DRY(Don't Repeat Yourself)다.

예제 데이터의 네 가지를 하나씩 가린다.

- 시간이 지나도 그대로면 상태가 아니다.
- 부모가 props로 넘기면 상태가 아니다.
- 기존 상태나 props로 계산할 수 있으면 상태가 아니다.

남는 것이 상태일 가능성이 높다. 이 예에서는 원래 상품 목록은 props이고, 검색어와 체크박스 값은 상태이며, 걸러진 상품 목록은 계산할 수 있으므로 상태가 아니다.

### props와 state

props는 함수에 넘기는 인수와 같다. 부모가 자식에게 데이터를 넘겨 모양을 맞춘다. state는 컴포넌트의 기억이다. 상호작용에 맞춰 정보를 바꾸고 추적한다. 부모는 자주 정보를 state에 두고, 자식에게는 props로 내려 준다.

## 4. 상태가 어디에 있어야 하는지 찾기

React는 부모에서 자식으로 데이터를 내린다. 상태마다 다음을 한다.

1. 그 상태에 따라 무언가를 렌더하는 컴포넌트를 모두 찾는다.
2. 그들의 가장 가까운 공통 부모를 찾는다.
3. 상태를 둘 곳을 정한다. 보통 공통 부모에 둔다. 공통 부모보다 위에 둘 수도 있다. 마땅한 곳이 없으면 상태만 담는 컴포넌트를 새로 만들어 공통 부모 위에 넣는다.

이 예에서는 `ProductTable`과 `SearchBar`가 검색어와 체크박스 값을 쓴다. 공통 부모는 `FilterableProductTable`이다.

```jsx
function FilterableProductTable({ products }) {
  const [filterText, setFilterText] = useState('');
  const [inStockOnly, setInStockOnly] = useState(false);
  // ...
}
```

`value`만 주고 `onChange`가 없으면, 공식 예는 읽기 전용 필드가 된다는 콘솔 오류를 보여 준다.

## 5. 역방향 데이터 흐름 추가하기

상태는 `FilterableProductTable`이 소유하므로, `setFilterText`와 `setInStockOnly`도 그 컴포넌트만 호출한다. `SearchBar`가 부모 상태를 바꾸려면 이 함수들을 props로 내려 준다.

```jsx
function SearchBar({
  filterText,
  inStockOnly,
  onFilterTextChange,
  onInStockOnlyChange
}) {
  return (
    <form>
      <input
        type="text"
        value={filterText}
        placeholder="Search..."
        onChange={(e) => onFilterTextChange(e.target.value)}
      />
      <label>
        <input
          type="checkbox"
          checked={inStockOnly}
          onChange={(e) => onInStockOnlyChange(e.target.checked)}
        />
        {' '}
        Only show products in stock
      </label>
    </form>
  );
}
```

이벤트와 상태 갱신은 [Adding Interactivity](https://react.dev/learn/adding-interactivity)에서 이어진다.

Thinking in React 페이지에는 챌린지가 없다. 이벤트와 상태는 Adding Interactivity 장에서 이어진다.

## 이 노트에서 펼치지 않은 공식 페이지

- Thinking in React 목업 그림 자체. 글이 아닌 이미지다
- Adding Interactivity 장의 본문. [09-events.md](09-events.md)부터 [11-render-and-state-updates.md](11-render-and-state-updates.md)에 정리했다
