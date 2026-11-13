package com.example.cascade.catalog;

import jakarta.annotation.PostConstruct;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.context.properties.EnableConfigurationProperties;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Component;

import java.sql.PreparedStatement;
import java.sql.SQLException;
import java.util.concurrent.atomic.AtomicReference;

@Component
@EnableConfigurationProperties(SeedProperties.class)
public class CatalogSeeder {

    private static final Logger log = LoggerFactory.getLogger(CatalogSeeder.class);
    private static final int BATCH = 8_000;

    private static final String[] CITIES = {
            "서울", "부산", "대구", "인천", "광주", "대전", "울산", "세종", "수원", "성남",
            "고양", "용인", "창원", "청주", "전주", "천안", "제주", "포항", "김해", "평택"
    };

    private static final String[] DEPT_NAMES = {
            "영업", "기획", "개발", "운영", "품질", "인사", "재무", "구매", "물류", "고객"
    };

    private final JdbcTemplate jdbcTemplate;
    private final SeedProperties seed;
    private final CatalogService catalogService;
    private final AtomicReference<CatalogStats> stats = new AtomicReference<>();

    public CatalogSeeder(JdbcTemplate jdbcTemplate, SeedProperties seed, CatalogService catalogService) {
        this.jdbcTemplate = jdbcTemplate;
        this.seed = seed;
        this.catalogService = catalogService;
    }

    public CatalogStats stats() {
        CatalogStats current = stats.get();
        if (current == null) {
            throw new IllegalStateException("시드가 아직 끝나지 않았습니다");
        }
        return current;
    }

    @PostConstruct
    public void seed() {
        requirePositive();
        Long existing = jdbcTemplate.queryForObject("SELECT COUNT(*) FROM team", Long.class);
        if (existing != null && existing > 0) {
            log.info("team rows already present: {}", existing);
        } else {
            long started = System.nanoTime();
            insertDivisions();
            insertDepartments();
            insertTeams();
            long seedMs = (System.nanoTime() - started) / 1_000_000;
            log.info("seed done in {} ms, team rows {}", seedMs, seed.teamRows());
        }

        CatalogResponse divisions = catalogService.divisions();
        long divisionId = divisions.options().getFirst().getId();
        CatalogResponse departments = catalogService.departments(divisionId);
        long departmentId = departments.options().getFirst().getId();
        CatalogResponse teams = catalogService.teams(departmentId);

        log.info("probe divisions {} ms, options {}", divisions.elapsedMs(), divisions.optionCount());
        log.info("probe departments {} ms, options {}", departments.elapsedMs(), departments.optionCount());
        log.info("probe teams {} ms, options {}", teams.elapsedMs(), teams.optionCount());

        long teamCodes = (long) seed.getDivisions()
                * seed.getDepartmentsPerDivision()
                * seed.getTeamsPerDepartment();
        stats.set(new CatalogStats(
                seed.getDivisions(),
                seed.getDivisions() * seed.getDepartmentsPerDivision(),
                seed.getTeamsPerDepartment(),
                seed.getRepeatsPerTeam(),
                seed.teamRows(),
                teamCodes,
                divisions.elapsedMs(),
                departments.elapsedMs(),
                teams.elapsedMs()
        ));
    }

    private void requirePositive() {
        if (seed.getDivisions() < 1
                || seed.getDepartmentsPerDivision() < 1
                || seed.getTeamsPerDepartment() < 1
                || seed.getRepeatsPerTeam() < 1) {
            throw new IllegalStateException("seed 값은 1 이상이어야 합니다");
        }
        if (seed.getDivisions() > 99
                || seed.getDepartmentsPerDivision() > 99
                || seed.getTeamsPerDepartment() > 99) {
            throw new IllegalStateException("코드 자리(2자리) 때문에 사업부·부서·팀은 각각 99까지입니다");
        }
    }

    private void insertDivisions() {
        jdbcTemplate.batchUpdate(
                "INSERT INTO division (id, code, name) VALUES (?,?,?)",
                new org.springframework.jdbc.core.BatchPreparedStatementSetter() {
                    @Override
                    public void setValues(PreparedStatement ps, int i) throws SQLException {
                        int index = i;
                        ps.setLong(1, index + 1L);
                        ps.setString(2, code("DV", index + 1));
                        ps.setString(3, city(index) + "사업부");
                    }

                    @Override
                    public int getBatchSize() {
                        return seed.getDivisions();
                    }
                }
        );
    }

    private void insertDepartments() {
        int total = seed.getDivisions() * seed.getDepartmentsPerDivision();
        jdbcTemplate.batchUpdate(
                "INSERT INTO department (id, division_id, code, name) VALUES (?,?,?,?)",
                new org.springframework.jdbc.core.BatchPreparedStatementSetter() {
                    @Override
                    public void setValues(PreparedStatement ps, int i) throws SQLException {
                        int divisionIndex = i / seed.getDepartmentsPerDivision();
                        int deptIndex = i % seed.getDepartmentsPerDivision();
                        ps.setLong(1, i + 1L);
                        ps.setLong(2, divisionIndex + 1L);
                        ps.setString(3, String.format("DP%02d%02d", divisionIndex + 1, deptIndex + 1));
                        ps.setString(4, city(divisionIndex) + " " + DEPT_NAMES[deptIndex % DEPT_NAMES.length] + " " + (deptIndex + 1));
                    }

                    @Override
                    public int getBatchSize() {
                        return total;
                    }
                }
        );
    }

    private void insertTeams() {
        long total = seed.teamRows();
        log.info("seed teams start, rows {}", total);
        String sql = "INSERT INTO team (id, division_id, department_id, code, name, name_key) VALUES (?,?,?,?,?,?)";
        for (long start = 1; start <= total; start += BATCH) {
            int size = (int) Math.min(BATCH, total - start + 1);
            long from = start;
            jdbcTemplate.batchUpdate(sql, new org.springframework.jdbc.core.BatchPreparedStatementSetter() {
                @Override
                public void setValues(PreparedStatement ps, int i) throws SQLException {
                    bindTeam(ps, from + i);
                }

                @Override
                public int getBatchSize() {
                    return size;
                }
            });
            long done = from + size - 1;
            if (done % 480_000 == 0 || done == total) {
                log.info("seed teams {}", done);
            }
        }
    }

    private void bindTeam(PreparedStatement ps, long id) throws SQLException {
        long zero = id - 1;
        int repeats = seed.getRepeatsPerTeam();
        int teamsPer = seed.getTeamsPerDepartment();
        int deptsPer = seed.getDepartmentsPerDivision();
        long rep = zero % repeats;
        long teamOrdinal = zero / repeats;
        int teamIndex = (int) (teamOrdinal % teamsPer);
        long deptOrdinal = teamOrdinal / teamsPer;
        int deptIndex = (int) (deptOrdinal % deptsPer);
        int divisionIndex = (int) (deptOrdinal / deptsPer);

        String divCode = code("DV", divisionIndex + 1);
        String deptCode = String.format("DP%02d%02d", divisionIndex + 1, deptIndex + 1);
        String teamCode = String.format("TM%02d%02d%02d", divisionIndex + 1, deptIndex + 1, teamIndex + 1);
        String teamName = DEPT_NAMES[deptIndex % DEPT_NAMES.length] + " " + (teamIndex + 1) + "팀";
        boolean retired = repeats > 1 && rep == repeats - 1;
        String nameKey = divCode + "/" + deptCode + "/" + teamCode + "/" + (retired ? "retired" : "open");
        long departmentId = (long) divisionIndex * deptsPer + deptIndex + 1;

        ps.setLong(1, id);
        ps.setInt(2, divisionIndex + 1);
        ps.setLong(3, departmentId);
        ps.setString(4, teamCode);
        ps.setString(5, teamName);
        ps.setString(6, nameKey);
    }

    private static String code(String prefix, int number) {
        return String.format("%s%02d", prefix, number);
    }

    private static String city(int divisionIndex) {
        return CITIES[divisionIndex % CITIES.length];
    }
}
