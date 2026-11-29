package com.example.lookup.condition;

import com.example.lookup.condition.LookupModels.CodeName;
import com.example.lookup.condition.LookupModels.ExtrasResponse;
import com.example.lookup.condition.LookupModels.HierarchyResponse;
import com.example.lookup.condition.LookupModels.HierarchyRow;
import com.example.lookup.condition.LookupModels.Item;
import com.example.lookup.condition.LookupModels.ItemsResponse;
import com.example.lookup.condition.LookupModels.OptionsResponse;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Locale;

@Service
public class ConditionService {

    private record LineRow(String code, String name, String companyCode, String plantCode) {
    }

    private record CrewRow(String code, String name, String divisionCode, String lineCode) {
    }

    private record ItemRow(
            String code,
            String name,
            String companyCode,
            String divisionCode,
            String plantCode,
            String lineCode,
            String crewCode) {
    }

    private static final List<HierarchyRow> HIERARCHY = List.of(
            row("C01", "한빛전자", "D11", "가전사업부", "P111", "수원1공장"),
            row("C01", "한빛전자", "D11", "가전사업부", "P112", "수원2공장"),
            row("C01", "한빛전자", "D12", "전장사업부", "P121", "평택공장"),
            row("C02", "한빛디스플레이", "D21", "패널사업부", "P211", "아산공장"),
            row("C02", "한빛디스플레이", "D22", "모듈사업부", "P221", "구미공장"));

    private static final List<LineRow> LINES = List.of(
            new LineRow("L111", "조립1라인", "C01", "P111"),
            new LineRow("L112", "조립2라인", "C01", "P111"),
            new LineRow("L121", "검사라인", "C01", "P112"),
            new LineRow("L211", "SMT라인", "C01", "P121"),
            new LineRow("L311", "증착라인", "C02", "P211"),
            new LineRow("L411", "모듈라인", "C02", "P221"));

    private static final List<CrewRow> CREWS = List.of(
            new CrewRow("W01", "주간A조", "D11", "L111"),
            new CrewRow("W02", "야간A조", "D11", "L111"),
            new CrewRow("W03", "주간B조", "D11", "L112"),
            new CrewRow("W04", "검사조", "D11", "L121"),
            new CrewRow("W11", "전장주간조", "D12", "L211"),
            new CrewRow("W21", "패널주간조", "D21", "L311"),
            new CrewRow("W22", "패널야간조", "D21", "L311"),
            new CrewRow("W31", "모듈주간조", "D22", "L411"));

    private static final List<ItemRow> ITEMS = List.of(
            item("IT100", "세탁기 제어보드", "C01", "D11", "P111", "L111", "W01"),
            item("IT110", "세탁기 모터", "C01", "D11", "P111", "L111", "W02"),
            item("IT120", "건조기 패널", "C01", "D11", "P111", "L112", "W03"),
            item("IT130", "검사 지그", "C01", "D11", "P112", "L121", "W04"),
            item("IT200", "전장 하네스", "C01", "D12", "P121", "L211", "W11"),
            item("IT300", "OLED 원장", "C02", "D21", "P211", "L311", "W21"),
            item("IT310", "OLED 드라이버", "C02", "D21", "P211", "L311", "W22"),
            item("IT400", "모듈 프레임", "C02", "D22", "P221", "L411", "W31"),
            item("IT401", "모듈 브라켓", "C02", "D22", "P221", "L411", "W31"));

    private static final ExtrasResponse EXTRAS = new ExtrasResponse(
            List.of(new CodeName("R01", "수도권"), new CodeName("R02", "충청"), new CodeName("R03", "영남")),
            List.of(new CodeName("Y2024", "2024년"), new CodeName("Y2025", "2025년"), new CodeName("Y2026", "2026년")),
            List.of(new CodeName("OPEN", "진행"), new CodeName("HOLD", "보류"), new CodeName("DONE", "완료")),
            List.of(new CodeName("A", "A등급"), new CodeName("B", "B등급"), new CodeName("C", "C등급")));

    public HierarchyResponse hierarchy() {
        return new HierarchyResponse(HIERARCHY);
    }

    public OptionsResponse lines(List<String> companyCode, List<String> plantCode) {
        List<String> companies = clean(companyCode);
        List<String> plants = clean(plantCode);
        if (companies.isEmpty() || plants.isEmpty()) {
            throw new IllegalArgumentException("법인과 공장이 필요합니다.");
        }
        List<CodeName> options = LINES.stream()
                .filter(line -> companies.contains(line.companyCode()) && plants.contains(line.plantCode()))
                .map(line -> new CodeName(line.code(), line.name()))
                .toList();
        return new OptionsResponse(options);
    }

    public OptionsResponse crews(List<String> divisionCode, List<String> lineCode) {
        List<String> divisions = clean(divisionCode);
        List<String> lines = clean(lineCode);
        if (divisions.isEmpty() && lines.isEmpty()) {
            throw new IllegalArgumentException("사업부 또는 라인이 필요합니다.");
        }
        List<CodeName> options = CREWS.stream()
                .filter(crew -> divisions.isEmpty() || divisions.contains(crew.divisionCode()))
                .filter(crew -> lines.isEmpty() || lines.contains(crew.lineCode()))
                .map(crew -> new CodeName(crew.code(), crew.name()))
                .toList();
        return new OptionsResponse(options);
    }

    public ItemsResponse items(
            List<String> companyCode,
            List<String> divisionCode,
            List<String> plantCode,
            List<String> lineCode,
            List<String> crewCode,
            String keyword) {
        String needle = keyword == null ? "" : keyword.trim().toLowerCase(Locale.ROOT);
        if (needle.isEmpty()) {
            throw new IllegalArgumentException("검색어는 1글자 이상이어야 합니다.");
        }
        List<String> companies = clean(companyCode);
        List<String> divisions = clean(divisionCode);
        List<String> plants = clean(plantCode);
        List<String> lines = clean(lineCode);
        List<String> crews = clean(crewCode);
        List<Item> items = ITEMS.stream()
                .filter(row -> matches(companies, row.companyCode()))
                .filter(row -> matches(divisions, row.divisionCode()))
                .filter(row -> matches(plants, row.plantCode()))
                .filter(row -> matches(lines, row.lineCode()))
                .filter(row -> matches(crews, row.crewCode()))
                .filter(row -> row.name().toLowerCase(Locale.ROOT).contains(needle))
                .map(row -> new Item(row.code(), row.name()))
                .toList();
        return new ItemsResponse(items);
    }

    public ExtrasResponse extras() {
        return EXTRAS;
    }

    private static boolean matches(List<String> expected, String actual) {
        return expected.isEmpty() || expected.contains(actual);
    }

    private static List<String> clean(List<String> values) {
        if (values == null) {
            return List.of();
        }
        return values.stream().map(String::trim).filter(value -> !value.isEmpty()).distinct().toList();
    }

    private static HierarchyRow row(
            String companyCode,
            String companyName,
            String divisionCode,
            String divisionName,
            String plantCode,
            String plantName) {
        return new HierarchyRow(companyCode, companyName, divisionCode, divisionName, plantCode, plantName);
    }

    private static ItemRow item(
            String code,
            String name,
            String companyCode,
            String divisionCode,
            String plantCode,
            String lineCode,
            String crewCode) {
        return new ItemRow(code, name, companyCode, divisionCode, plantCode, lineCode, crewCode);
    }
}
