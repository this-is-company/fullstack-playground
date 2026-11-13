-- 부모 컬럼에는 보조 인덱스를 두지 않는다.
-- H2는 FK를 만들면 그 컬럼에 인덱스를 같이 만들기 때문에 FK도 없다.
-- 인덱스가 있으면 수백만 행이어도 부모 id 조회는 수 ms로 끝난다.

CREATE TABLE IF NOT EXISTS division (
    id BIGINT PRIMARY KEY,
    code VARCHAR(20) NOT NULL,
    name VARCHAR(80) NOT NULL
);

CREATE TABLE IF NOT EXISTS department (
    id BIGINT PRIMARY KEY,
    division_id BIGINT NOT NULL,
    code VARCHAR(20) NOT NULL,
    name VARCHAR(80) NOT NULL
);

CREATE TABLE IF NOT EXISTS team (
    id BIGINT PRIMARY KEY,
    division_id INT NOT NULL,
    department_id INT NOT NULL,
    code VARCHAR(32) NOT NULL,
    name VARCHAR(80) NOT NULL,
    name_key VARCHAR(80) NOT NULL
);
