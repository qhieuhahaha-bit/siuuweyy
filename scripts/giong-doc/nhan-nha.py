"""Thêm nút chỉnh độ lên xuống giọng vào mô hình Kokoro. Chạy một lần: python scripts/giong-doc/nhan-nha.py model.onnx model-nn.onnx

Đường cao độ (F0) mô hình đoán ra được giãn quanh cao độ trung bình trước khi tạo tiếng, nên không méo như chỉnh sau khi thu.
Câu càng ngang thì giãn càng nhiều, câu vốn đã lên xuống nhiều thì giãn ít.
Đầu vào mới: sway = độ lệch chuẩn cao độ muốn đạt (nửa cung), shift = nhân cao độ cả câu (1 là giữ nguyên).
"""
import sys
import onnx
from onnx import TensorProto, helper as h

SRC = "/encoder/F0_proj/Conv_output_0"
LOW, HIGH = 1.15, 1.7  # giãn ít nhất và nhiều nhất

m = onnx.load(sys.argv[1])
g = m.graph
for n in g.node:
    for i, x in enumerate(n.input):
        if x == SRC:
            n.input[i] = "nn_out"
const = {"nn_60": 60.0, "nn_1": 1.0, "nn_eps": 1e-3, "nn_semi": 17.312340490667562, "nn_low": LOW, "nn_high": HIGH}
g.initializer.extend(h.make_tensor(k, TensorProto.FLOAT, [], [v]) for k, v in const.items())
g.input.extend(h.make_tensor_value_info(k, TensorProto.FLOAT, [1]) for k in ("sway", "shift"))
f = "nn_f"
new = [
    h.make_node("Greater", [SRC, "nn_60"], ["nn_on"]),  # chỉ tính chỗ có tiếng
    h.make_node("Cast", ["nn_on"], ["nn_v"], to=TensorProto.FLOAT),
    h.make_node("Max", [SRC, "nn_1"], ["nn_pos"]),
    h.make_node("Log", ["nn_pos"], [f]),
    h.make_node("ReduceSum", ["nn_v"], ["nn_n0"], keepdims=1),
    h.make_node("Add", ["nn_n0", "nn_eps"], ["nn_n"]),
    h.make_node("Mul", [f, "nn_v"], ["nn_fv"]),
    h.make_node("ReduceSum", ["nn_fv"], ["nn_sum"], keepdims=1),
    h.make_node("Div", ["nn_sum", "nn_n"], ["nn_mean"]),
    h.make_node("Sub", [f, "nn_mean"], ["nn_d"]),
    h.make_node("Mul", ["nn_d", "nn_d"], ["nn_d2"]),
    h.make_node("Mul", ["nn_d2", "nn_v"], ["nn_d2v"]),
    h.make_node("ReduceSum", ["nn_d2v"], ["nn_s2"], keepdims=1),
    h.make_node("Div", ["nn_s2", "nn_n"], ["nn_var"]),
    h.make_node("Sqrt", ["nn_var"], ["nn_sd0"]),
    h.make_node("Mul", ["nn_sd0", "nn_semi"], ["nn_sd1"]),
    h.make_node("Add", ["nn_sd1", "nn_eps"], ["nn_sd"]),
    h.make_node("Div", ["sway", "nn_sd"], ["nn_k0"]),
    h.make_node("Clip", ["nn_k0", "nn_low", "nn_high"], ["nn_k"]),
    h.make_node("Mul", ["nn_d", "nn_k"], ["nn_dk"]),
    h.make_node("Add", ["nn_dk", "nn_mean"], ["nn_lf"]),
    h.make_node("Exp", ["nn_lf"], ["nn_e"]),
    h.make_node("Mul", ["nn_e", "shift"], ["nn_es"]),
    h.make_node("Where", ["nn_on", "nn_es", SRC], ["nn_out"]),
]
at = next(i for i, n in enumerate(g.node) if SRC in n.output) + 1
old = list(g.node)
del g.node[:]
g.node.extend(old[:at] + new + old[at:])
onnx.save(m, sys.argv[2])
